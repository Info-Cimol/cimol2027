<?php

declare(strict_types=1);

namespace Config;

use CodeIgniter\Modules\Modules as BaseModules;

class Modules extends BaseModules
{
    /** @var array{only?: list<string>, exclude?: list<string>} */
    public $composerPackages = [];

    /** @var list<string> */
    public $aliases = ['events', 'filters', 'registrars', 'routes', 'services'];
}
