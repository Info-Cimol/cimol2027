<?php

declare(strict_types=1);

namespace Config;

use CodeIgniter\Config\BaseConfig;

class UserAgents extends BaseConfig
{
    /** @var array<string, string> */
    public array $platforms = [
        'windows' => 'Windows',
        'linux' => 'Linux',
        'macintosh' => 'Mac OS X',
        'android' => 'Android',
        'iphone' => 'iOS',
    ];

    /** @var array<string, string> */
    public array $browsers = [
        'Chrome' => 'Chrome',
        'Firefox' => 'Firefox',
        'Safari' => 'Safari',
        'Edge' => 'Edge',
    ];

    /** @var array<string, string> */
    public array $mobiles = [];

    /** @var array<string, string> */
    public array $robots = [];
}
