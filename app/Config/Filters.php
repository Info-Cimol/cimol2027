<?php

declare(strict_types=1);

namespace Config;

use CodeIgniter\Config\Filters as BaseFilters;
use CodeIgniter\Filters\CSRF;

/**
 * Minimal application filter configuration for the initial project scaffold.
 */
class Filters extends BaseFilters
{
    /** @var array<string, class-string|list<class-string>> */
    public array $aliases = [
        'csrf' => CSRF::class,
    ];

    /** @var array{before: list<string>, after: list<string>} */
    public array $required = [
        'before' => [],
        'after' => [],
    ];

    /** @var array{before: list<string>, after: list<string>} */
    public array $globals = [
        'before' => ['csrf'],
        'after' => [],
    ];

    /** @var array<string, list<string>> */
    public array $methods = [];

    /** @var array<string, array<string, list<string>>> */
    public array $filters = [];
}
