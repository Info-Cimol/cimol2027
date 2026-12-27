<?php

declare(strict_types=1);

namespace Config;

use CodeIgniter\Config\View as BaseView;

/**
 * Minimal view configuration for the initial project scaffold.
 */
class View extends BaseView
{
    public $saveData = true;

    /** @var array<string, callable(mixed): mixed> */
    public $filters = [];

    /** @var array<string, callable(mixed...): mixed> */
    public $plugins = [];

    public bool $restrictParserConditionals = false;

    /** @var list<class-string<\CodeIgniter\View\ViewDecoratorInterface>> */
    public array $decorators = [];
}
