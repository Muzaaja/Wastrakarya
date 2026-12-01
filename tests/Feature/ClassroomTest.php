<?php

namespace Tests\Feature;

use App\Models\Classroom;
use App\Models\User;
use App\Models\UserDrawing;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class ClassroomTest extends TestCase
{
    use RefreshDatabase;

    public function test_subscribed_user_can_create_classroom_and_becomes_member(): void
    {
        $owner = User::factory()->subscribed()->create();

        $this->actingAs($owner)
            ->post(route('classrooms.store'), [
                'name' => 'Batik Nusantara XII',
            ])
            ->assertRedirect();

        $classroom = Classroom::where('name', 'Batik Nusantara XII')->first();

        $this->assertNotNull($classroom);
        $this->assertSame($owner->id, $classroom->user_id);
        $this->assertSame(6, strlen($classroom->code));
        $this->assertSame(strtoupper($classroom->code), $classroom->code);
        $this->assertTrue($classroom->users()->where('users.id', $owner->id)->exists());
    }

    public function test_regular_user_without_subscription_cannot_create_classroom(): void
    {
        $regularUser = User::factory()->create(['is_subscribed' => false]);

        $this->actingAs($regularUser)
            ->post(route('classrooms.store'), [
                'name' => 'Kelas Tidak Sah',
            ])
            ->assertForbidden();

        $this->assertDatabaseMissing('classrooms', ['name' => 'Kelas Tidak Sah']);
    }

    public function test_user_can_join_classroom_case_insensitively_and_rejects_invalid_code(): void
    {
        $owner = User::factory()->create();
        $student = User::factory()->create();

        $classroom = Classroom::create([
            'user_id' => $owner->id,
            'name' => 'Kelas Membatik',
            'code' => 'ABC123',
        ]);
        $owner->classrooms()->attach($classroom->id);

        $this->actingAs($student)
            ->post(route('classrooms.join'), [
                'code' => ' abc123 ',
            ])
            ->assertRedirect()
            ->assertSessionHasNoErrors();

        $this->assertTrue($classroom->users()->where('users.id', $student->id)->exists());

        $this->actingAs($student)
            ->post(route('classrooms.join'), [
                'code' => 'NOPE99',
            ])
            ->assertSessionHasErrors('code');
    }

    public function test_only_classroom_members_can_view_classroom(): void
    {
        $owner = User::factory()->create();
        $member = User::factory()->create();
        $outsider = User::factory()->create();

        $classroom = Classroom::create([
            'user_id' => $owner->id,
            'name' => 'Kelas Privat',
            'code' => 'PRIV01',
        ]);
        $classroom->users()->attach([$owner->id, $member->id]);

        $this->actingAs($member)
            ->get(route('classroom.show', ['code' => 'priv01']))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Classroom/Show')
                ->where('classroom.id', $classroom->id)
                ->where('isAdmin', false));

        $this->actingAs($outsider)
            ->get(route('classroom.show', ['code' => 'PRIV01']))
            ->assertForbidden();
    }

    public function test_classroom_member_without_subscription_can_access_and_collaborate_on_classroom_drawing(): void
    {
        $owner = User::factory()->create(['is_subscribed' => false]);
        $member = User::factory()->create(['is_subscribed' => false]);

        $classroom = Classroom::create([
            'user_id' => $owner->id,
            'name' => 'Studio Bersama',
            'code' => 'STDU01',
        ]);
        $classroom->users()->attach([$owner->id, $member->id]);

        $response = $this->actingAs($owner)
            ->post(route('classroom.drawings.store', ['code' => 'STDU01']));

        $drawing = UserDrawing::where('classroom_id', $classroom->id)->first();

        $this->assertNotNull($drawing);
        $response->assertRedirect(route('canvas.show', ['drawing' => $drawing->id]));

        $this->actingAs($member)
            ->get(route('canvas.show', ['drawing' => $drawing->id]))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('WastraCanvas')
                ->where('initialDrawing.id', $drawing->id)
                ->where('initialDrawing.is_owner', false)
                ->where('initialDrawing.can_collaborate', true));

        $this->actingAs($member)
            ->getJson("/api/user-drawings/{$drawing->id}")
            ->assertOk()
            ->assertJsonPath('id', $drawing->id);

        $this->actingAs($member)
            ->putJson("/api/user-drawings/{$drawing->id}", [
                'title' => 'Tidak Boleh Disimpan Non-Owner',
            ])
            ->assertForbidden();

        $this->actingAs($owner)
            ->putJson("/api/user-drawings/{$drawing->id}", [
                'title' => 'Karya Bersama Disimpan Owner',
                'data_url' => 'data:image/webp;base64,classroom_edit',
            ])
            ->assertOk()
            ->assertJsonPath('title', 'Karya Bersama Disimpan Owner');
    }

    public function test_only_classroom_owner_can_delete_classroom(): void
    {
        $owner = User::factory()->create();
        $member = User::factory()->create();

        $classroom = Classroom::create([
            'user_id' => $owner->id,
            'name' => 'Kelas Hapus',
            'code' => 'DEL001',
        ]);
        $classroom->users()->attach([$owner->id, $member->id]);

        $this->actingAs($member)
            ->delete(route('classroom.destroy', ['code' => 'DEL001']))
            ->assertForbidden();

        $this->assertDatabaseHas('classrooms', ['id' => $classroom->id]);

        $this->actingAs($owner)
            ->delete(route('classroom.destroy', ['code' => 'DEL001']))
            ->assertRedirect('/');

        $this->assertDatabaseMissing('classrooms', ['id' => $classroom->id]);
    }
}
