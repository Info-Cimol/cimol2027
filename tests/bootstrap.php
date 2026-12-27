<?php

// phpcs:disable PSR1.Files.SideEffects

declare(strict_types=1);

$rootPath = dirname(__DIR__) . DIRECTORY_SEPARATOR;
define('ROOTPATH', $rootPath);
define('APPPATH', $rootPath . 'app' . DIRECTORY_SEPARATOR);
define('WRITEPATH', $rootPath . 'writable' . DIRECTORY_SEPARATOR);
define('ENVIRONMENT', 'development');

require $rootPath . 'app/Config/Constants.php';
require $rootPath . 'vendor/autoload.php';
require $rootPath . 'vendor/codeigniter4/framework/system/Common.php';
