<?php

declare(strict_types=1);

namespace Config;

use CodeIgniter\Cache\Handlers\DummyHandler;
use CodeIgniter\Cache\Handlers\FileHandler;
use CodeIgniter\Config\BaseConfig;

class Cache extends BaseConfig
{
    public string $handler = 'file';
    public string $backupHandler = 'dummy';
    public string $prefix = '';
    public int $ttl = 60;
    public string $reservedCharacters = '{}()/\\@:';

    /** @var bool|array<string, mixed> */
    public bool|array $cacheQueryString = false;

    /** @var list<int> */
    public array $cacheStatusCodes = [];

    /** @var array{storePath?: string, mode?: int} */
    public array $file = [
        'storePath' => WRITEPATH . 'cache/',
        'mode' => 0640,
    ];

    /** @var array<string, class-string> */
    public array $validHandlers = [
        'dummy' => DummyHandler::class,
        'file' => FileHandler::class,
    ];
}
