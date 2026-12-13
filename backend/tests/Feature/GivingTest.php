<?php
namespace Tests\Feature;
use App\Models\Donation;
use App\Models\GivingCase;
use Database\Seeders\DatabaseSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class GivingTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        putenv('ADL_SEED_HOUSEHOLDS=20');
        $this->seed(DatabaseSeeder::class);
    }

    public function test_public_cases_are_listed_hardest_first(): void
    {
        $r = $this->getJson('/api/v1/public/cases')->assertOk();
        $rows = $r->json('data');
        $this->assertNotEmpty($rows);
        $this->assertSame('critical', $rows[0]['urgency']);
        $this->assertArrayNotHasKey('story', $rows[0]);
        $this->assertArrayNotHasKey('nationalId', $rows[0]);
    }

    public function test_case_detail_carries_the_story_and_timeline(): void
    {
        $case = GivingCase::publiclyVisible()->first();
        $d = $this->getJson('/api/v1/public/cases/'.$case->id)->assertOk()->json('data');
        $this->assertNotEmpty($d['story']);
        $this->assertNotEmpty($d['timeline']);
    }

    public function test_pledge_returns_a_tracking_code_and_moves_the_case_forward(): void
    {
        $case = GivingCase::where('status', 'open')->whereRaw('raised_amount < goal_amount')->first();
        $before = $case->raised_amount;

        $res = $this->postJson('/api/v1/public/donations', [
            'caseId' => $case->id, 'amount' => 15, 'donorName' => 'متبرع', 'donorEmail' => 'a@b.co',
        ])->assertStatus(201);

        $code = $res->json('data.trackingCode');
        $this->assertStringStartsWith('ADL-', $code);
        $this->assertSame($before + 15, GivingCase::find($case->id)->raised_amount);

        $track = $this->getJson('/api/v1/public/donations/'.$code)->assertOk()->json('data');
        $this->assertCount(2, $track['steps']);
        $this->assertArrayNotHasKey('donorEmail', $track);
    }

    public function test_pledge_cannot_exceed_the_remaining_amount(): void
    {
        $case = GivingCase::where('status', 'open')->first();
        $this->postJson('/api/v1/public/donations', ['caseId' => $case->id, 'amount' => 5000])
            ->assertStatus(422)->assertJsonPath('error.code', 'AMOUNT_ABOVE_REMAINING');
    }

    public function test_partner_delivery_moves_every_donor_to_delivered(): void
    {
        $case = GivingCase::where('status', 'open')->first();
        $this->postJson('/api/v1/public/donations', ['caseId' => $case->id, 'amount' => 5])->assertStatus(201);
        $code = Donation::latest('id')->first()->tracking_code;

        $token = $this->postJson('/api/v1/auth/login', ['email' => 'heba@adl.ps', 'password' => 'demo1234'])
            ->json('data.accessToken');
        $this->withToken($token)->postJson('/api/v1/cases/'.$case->id.'/deliver', ['note' => 'سلّمت المساعدة بيد موظف ميداني'])
            ->assertOk();

        $track = $this->getJson('/api/v1/public/donations/'.$code)->json('data');
        $this->assertSame('delivered', $track['status']);
        $this->assertSame('وصلت المساعدة إلى الأسرة', $track['steps'][2]['title']);
    }

    public function test_unknown_tracking_code_returns_a_friendly_404(): void
    {
        $this->getJson('/api/v1/public/donations/ADL-NOPE99')
            ->assertStatus(404)->assertJsonPath('error.code', 'TRACKING_NOT_FOUND');
    }
}
