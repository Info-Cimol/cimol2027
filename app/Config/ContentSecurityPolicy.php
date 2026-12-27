<?php

declare(strict_types=1);

namespace Config;

use CodeIgniter\Config\BaseConfig;

class ContentSecurityPolicy extends BaseConfig
{
    public bool $reportOnly = false;
    public ?string $reportURI = null;
    public ?string $reportTo = null;
    public bool $upgradeInsecureRequests = false;
    /** @var array<int, string>|string|null */ public array|string|null $defaultSrc = null;
    /** @var array<int, string>|string */ public array|string $scriptSrc = 'self';
    /** @var array<int, string>|string */ public array|string $scriptSrcElem = 'self';
    /** @var array<int, string>|string */ public array|string $scriptSrcAttr = 'self';
    /** @var array<int, string>|string */ public array|string $styleSrc = 'self';
    /** @var array<int, string>|string */ public array|string $styleSrcElem = 'self';
    /** @var array<int, string>|string */ public array|string $styleSrcAttr = 'self';
    /** @var array<int, string>|string */ public array|string $imageSrc = 'self';
    /** @var array<int, string>|string|null */ public array|string|null $baseURI = null;
    /** @var array<int, string>|string */ public array|string $childSrc = 'self';
    /** @var array<int, string>|string */ public array|string $connectSrc = 'self';
    /** @var array<int, string>|string|null */ public array|string|null $fontSrc = null;
    /** @var array<int, string>|string */ public array|string $formAction = 'self';
    /** @var array<int, string>|string|null */ public array|string|null $frameAncestors = null;
    /** @var array<int, string>|string|null */ public array|string|null $frameSrc = null;
    /** @var array<int, string>|string|null */ public array|string|null $mediaSrc = null;
    /** @var array<int, string>|string */ public array|string $objectSrc = 'self';
    /** @var array<int, string>|string|null */ public array|string|null $manifestSrc = null;
    /** @var array<int, string>|string */ public array|string $workerSrc = [];
    /** @var array<int, string>|string|null */ public array|string|null $pluginTypes = null;
    /** @var array<int, string>|string|null */ public array|string|null $sandbox = null;
    public string $styleNonceTag = '{csp-style-nonce}';
    public string $scriptNonceTag = '{csp-script-nonce}';
    public bool $autoNonce = true;
}
