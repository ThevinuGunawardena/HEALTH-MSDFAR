<?php

$defaultPassword = (PHP_OS_FAMILY === 'Darwin') ? '12345' : '';
$dbPassword = getenv('DB_PASSWORD') !== false ? getenv('DB_PASSWORD') : $defaultPassword;

return [
    'components' => [
        'db' => [
            'class' => 'yii\db\Connection',
            'dsn' => 'mysql:host=127.0.0.1;dbname=dfar_ms',
            'username' => 'root',
            'password' => $dbPassword,
            'charset' => 'utf8',
        ],
        'mailer' => [
            'class' => 'yii\swiftmailer\Mailer',
            'viewPath' => '@common/mail',
            // send all mails to a file by default. You have to set
            // 'useFileTransport' to false and configure a transport
            // for the mailer to send real emails.
            'useFileTransport' => true,
        ],
    ],
];
