<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PermissionController extends Controller
{
    public function data(Request $request)
    {
        // Fetch permissions based on the request
        $permissions = \App\Models\Permission::query();

        if ($request->has('search')) {
            $permissions->where('name', 'like', '%' . $request->input('search') . '%');
        }

        return response()->json($permissions->get());
    }
}
