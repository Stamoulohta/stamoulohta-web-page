<?php namespace Grav\Plugin;

use Grav\Common\Plugin;

class SendmailPlugin extends Plugin
{
    public static function getSubscribedEvents()
    {
        return [
            'onPluginsInitialized' => ['onPluginsInitialized', 0],
            'onTwigTemplatePaths' => ['onTwigTemplatePaths', 0]
        ];
    }

    public function onPluginsInitialized()
    {
        if (strpos($this->grav['uri']->url(), 'sendmail') !== false) {
            $this->enable([
                'onTwigInitialized' => ['onTwigInitialized', 0]
            ]);
        }
    }

    public function onTwigInitialized()
    {
        $this->grav['twig']->twig()->addFunction(new \Twig_SimpleFunction('sendmail', [$this, 'sendmail']));
    }

    public function onTwigTemplatePaths()
    {
        $this->grav['twig']->twig_paths[] = __DIR__ . '/templates';
    }

    public function sendmail()
    {
        $input = json_decode(file_get_contents('php://input'), true);
        $sender = $input['sender'];
        $message = $input['message'];
        $header = $this->grav['page']->header();
        $subject = isset($header->subject) ? $header->subject : "Mail from {$this->grav['uri']->host()}";
        $receiver = isset($header->receiver) ? $header->receiver : "g.a.stamoulis@gmail.com";

        //return mail($receiver, $subject, $input['message'], ['from' => $input['sender']]);
        return rand(0, 1) == 1;
    }
}
