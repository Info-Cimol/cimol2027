<?php

declare(strict_types=1);

namespace Config;

use CodeIgniter\Database\Config;

class Database extends Config
{
    /** @var array<string, mixed> */
    public array $default = [
        'DSN' => '', 'hostname' => 'mysql', 'username' => 'cimol', 'password' => 'cimol',
        'database' => 'cimol', 'DBDriver' => 'MySQLi', 'DBPrefix' => '', 'pConnect' => false,
        'DBDebug' => true, 'charset' => 'utf8mb4', 'DBCollat' => 'utf8mb4_unicode_ci',
        'swapPre' => '', 'encrypt' => false, 'compress' => false, 'strictOn' => false,
        'failover' => [], 'port' => 3306,
    ];
}
