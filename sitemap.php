<?php
header('Content-type: text/xml');

print <<< STATIC
<?xml version="1.0" encoding="UTF-8" ?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">
STATIC;

$site_url = 'https://stamoulohta.com';

$path_pages = 'user/pages/home';
$path_projects = "{$path_pages}/_projects";

$format = '<url><loc>%s</loc><lastmod>%s</lastmod><changefreq>%s</changefreq><priority>%.1f</priority></url>';
$pages = array_diff(scandir($path_pages), array('..', '.'));
$projects =  array_diff(scandir($path_projects), array('..', '.'));

printf($format, $site_url, date('c', filemtime($path_pages)), 'weekly', 1);

foreach($pages as $page) {
    $page_path = "{$path_pages}/{$page}";
    if(! is_dir($page_path)) {
        continue;
    };
    printf($format, "{$site_url}#{$page}", date('c', filemtime($page_path)), 'weekly', 0.9);
}

foreach($projects as $project) {
    $project_path = "{$path_projects}/{$project}";
    if(! is_dir($project_path)) {
        continue;
    }

    foreach(file("{$project_path}/frontmatter.yaml", FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) as $line) {
        $lower = strtolower($line);
        if(str_contains($lower, 'published') && str_contains($lower, 'false')) {
            continue(2);
        }
    }

    printf($format, "{$site_url}#{$project}", date('c', filemtime($project_path)), 'weekly', 0.8);
}

echo('</urlset>');
