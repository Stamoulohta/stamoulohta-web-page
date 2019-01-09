<?php
header('Content-Type: text/plain');

$rep = 'https://bitbucket.org/stamoulohta/stamoulohta/get/HEAD.zip';
$loc = 'user.zip';
$des = 'user';

function info($operation, $success)
{
    echo($operation . str_pad($success ? '[ok]' : '[fail]', 80 - strlen($operation), '.', STR_PAD_LEFT) . PHP_EOL);
    if(!$success) exit();
}

function download($rep, $loc)
{
    $res = file_put_contents($loc, fopen($rep, 'r')) !== false;
    info('download', $res);
}

function unzip($loc, $des)
{
    $zip = new ZipArchive();

    if($zip->open($loc) === true){
        $old_root = basename($zip->getNameIndex(0));
        if($old_root === $des){
            info('rename', true);
        }else{
            for($i = 0; $i < $zip->numFiles; $i++){
                $fname = $zip->getNameIndex($i);
                $pos = strpos($fname, $old_root); // Returns the first occurence.
                if($pos !== false){
                    $new_fname = substr_replace($fname, $des, $pos, strlen($old_root));
                    $zip->renameIndex($i, $new_fname);
                    info($new_fname, true);
                }else{
                    $zip->close();
                    info('rename', false);
                }
            }
        }
        $zip->close(); // Archive needs to be closed and reopened
        if($zip->open($loc) === true){
            $zip->extractTo('..');
            $zip->close();
            info('extract', true);
        }else{
            info('extract', false);
            exit($zip->getStatusString());
        }
    }
}

download($rep, $loc);
unzip($loc, $des);
info('update', true);
