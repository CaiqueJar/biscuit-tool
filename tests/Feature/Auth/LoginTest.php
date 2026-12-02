<?php

namespace Tests\Feature\Auth;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Auth;
use Tests\TestCase;

class LoginTest extends TestCase
{
    use RefreshDatabase;

    public function test_user_can_log_in_with_valid_credentials(): void
    {
        $user = User::factory()->create();

        $this->post(route('login.submit'), [
            'email' => $user->email,
            'password' => 'password',
        ])->assertRedirect('/dashboard');

        $this->assertAuthenticatedAs($user);
    }

    public function test_user_cannot_log_in_with_an_invalid_password(): void
    {
        $user = User::factory()->create();

        $this->post(route('login.submit'), [
            'email' => $user->email,
            'password' => 'wrong-password',
        ])->assertSessionHasErrors('email');

        $this->assertGuest();
    }

    public function test_user_is_remembered_when_the_option_is_checked(): void
    {
        $user = User::factory()->create();

        $this->post(route('login.submit'), [
            'email' => $user->email,
            'password' => 'password',
            'remember' => 'on',
        ])->assertCookie(Auth::guard()->getRecallerName());
    }

    public function test_user_is_not_remembered_by_default(): void
    {
        $user = User::factory()->create();

        $this->post(route('login.submit'), [
            'email' => $user->email,
            'password' => 'password',
        ])->assertCookieMissing(Auth::guard()->getRecallerName());
    }

    public function test_email_and_password_are_required(): void
    {
        $this->post(route('login.submit'))
            ->assertSessionHasErrors(['email', 'password']);

        $this->assertGuest();
    }
}
