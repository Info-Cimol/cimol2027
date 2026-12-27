<?php

declare(strict_types=1);

namespace Tests\Unit;

use PHPUnit\Framework\TestCase;
use Config\App;

final class SmokeTest extends TestCase
{
    public function testEnvironmentIsReady(): void
    {
        $config = new App();

        self::assertSame('pt-BR', $config->defaultLocale);
        self::assertSame('America/Sao_Paulo', $config->appTimezone);
    }
}
