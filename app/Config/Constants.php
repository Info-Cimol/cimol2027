<?php

declare(strict_types=1);

if (! defined('APP_NAMESPACE')) {
    define('APP_NAMESPACE', 'App');
}

if (! defined('COMPOSER_PATH')) {
    define('COMPOSER_PATH', ROOTPATH . 'vendor/autoload.php');
}

if (! defined('SECOND')) {
    define('SECOND', 1);
}
if (! defined('MINUTE')) {
    define('MINUTE', 60);
}
if (! defined('HOUR')) {
    define('HOUR', 3_600);
}
if (! defined('DAY')) {
    define('DAY', 86_400);
}
if (! defined('WEEK')) {
    define('WEEK', 604_800);
}
if (! defined('MONTH')) {
    define('MONTH', 2_592_000);
}
if (! defined('YEAR')) {
    define('YEAR', 31_536_000);
}

if (! defined('EXIT_SUCCESS')) {
    define('EXIT_SUCCESS', 0);
}
if (! defined('EXIT_ERROR')) {
    define('EXIT_ERROR', 1);
}
