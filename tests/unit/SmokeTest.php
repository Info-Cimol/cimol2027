<?php

declare(strict_types=1);

namespace Tests\Unit;

use PHPUnit\Framework\TestCase;

final class SmokeTest extends TestCase
{
    public function testEnvironmentIsReady(): void
    {
        self::assertSame('pt-BR', config('App')->defaultLocale);
        self::assertSame('America/Sao_Paulo', config('App')->appTimezone);
    }
}
