<?php
// Read or modify projects belonging to the authenticated user.
require 'db.php';
// Scope all database operations to the signed-in account.
$id=uid();
// Handle save and remove requests sent by the React application.
if ($_SERVER['REQUEST_METHOD']==='POST') {
    $d=input();
    $p=$d['project']??[];
    // Validate the repository identifier.
    $repo=filter_var($p['id']??null,FILTER_VALIDATE_INT);
    // Remove only a repository owned by this user.
    if (!$repo||$repo<1) {
        reply(['error'=>'Invalid project'],400);
    }
    if (($d['action']??'')==='remove') {
        $s=$pdo->prepare('DELETE FROM saved_projects WHERE user_id=? AND github_repo_id=?');
        $s->execute([$id,$repo]);
    }
    // Validate the GitHub link before saving repository metadata.
    elseif (($d['action']??'')==='save') {
        $url=$p['html_url']??'';
        if (parse_url($url,PHP_URL_SCHEME)!=='https'||parse_url($url,PHP_URL_HOST)!=='github.com') {
            reply(['error'=>'Invalid GitHub URL'],400);
        }
        $s = $pdo->prepare(
        'INSERT INTO saved_projects(user_id,github_repo_id,project_name,description,language,stars,github_url) VALUES(?,?,?,?,?,?,?)
         ON DUPLICATE KEY UPDATE project_name=VALUES(project_name)'
    );
        $s->execute([$id,$repo,$p['name']??'Project',$p['description']??null,$p['language']??null,max(0,(int)($p['stargazers_count']??0)),$url]);
    }
    else reply(['error'=>'Invalid action'],400);
}
elseif ($_SERVER['REQUEST_METHOD']!=='GET') {
    reply(['error'=>'Method not allowed'],405);
}
// Return the updated collection after either operation.
$s = $pdo->prepare(
        'SELECT github_repo_id AS id,project_name AS name,description,language,stars AS stargazers_count,github_url AS html_url
         FROM saved_projects
         WHERE user_id=?
         ORDER BY saved_id DESC'
    );
$s->execute([$id]);
$rows=$s->fetchAll();
// Normalize IDs to numbers for JavaScript comparisons.
foreach ($rows as &$row) {
    $row['id']=(int)$row['id'];
}
reply(['projects'=>$rows]);
