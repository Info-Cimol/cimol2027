<?php

declare(strict_types=1);

namespace Tests\Unit;

use CodeIgniter\Filters\CSRF;
use Config\Filters;
use PHPUnit\Framework\TestCase;

final class FiltersTest extends TestCase
{
    public function testCsrfIsEnabledGlobally(): void
    {
        $config = new Filters();

        self::assertSame(CSRF::class, $config->aliases['csrf']);
        self::assertContains('csrf', $config->globals['before']);
    }
}
