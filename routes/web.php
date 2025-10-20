<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return redirect('/form');
});

Route::get('/form', function () {
    return Inertia::render('Form/MembersForm');
});

Route::get('/login', function () {
    return Inertia::render('Admin/AdminLogin');
});

Route::get('/members', function () {
    return Inertia::render('AllMembers/MembersTable');
});
