<?php

namespace App\Auth;

use App\Models\User;
use Illuminate\Contracts\Auth\Authenticatable;
use Illuminate\Contracts\Auth\UserProvider;

class StaticUserProvider implements UserProvider
{
    protected array $user = [
        'id' => 1,
        'name' => 'Dhia alMahdi',
        'email' => 'dhia@gmail.com',
        'password' => '571956',
    ];

    public function retrieveById($identifier): ?Authenticatable
    {
        return $identifier === $this->user['id'] ? $this->createUser() : null;
    }

    public function retrieveByToken($identifier, $token): ?Authenticatable
    {
        return null;
    }

    public function updateRememberToken(Authenticatable $user, $token): void
    {
        // Remember-token behavior is not used for this static auth provider.
    }

    public function retrieveByCredentials(array $credentials): ?Authenticatable
    {
        \Log::info('retrieveByCredentials called', ['email' => $credentials['email'] ?? 'none']);
        if (empty($credentials['email']) || $credentials['email'] !== $this->user['email']) {
            \Log::info('Email does not match');
            return null;
        }

        \Log::info('Email matches, returning user');
        return $this->createUser();
    }

    public function validateCredentials(Authenticatable $user, array $credentials): bool
    {
        \Log::info('validateCredentials called', ['password_provided' => isset($credentials['password'])]);
        $result = isset($credentials['password'])
            && $credentials['password'] === $this->user['password'];
        \Log::info('validateCredentials result', ['result' => $result]);
        return $result;
    }

    public function rehashPasswordIfRequired(Authenticatable $user, array $credentials, bool $force = false): void
    {
        // No-op for static user provider - passwords are not hashed
    }

    protected function createUser(): User
    {
        $user = new User([
            'id' => $this->user['id'],
            'name' => $this->user['name'],
            'email' => $this->user['email'],
            'password' => $this->user['password'],
        ]);

        $user->exists = true;

        return $user;
    }
}
