<?php

namespace App\Http\Controllers;

use App\Models\Role;
use Illuminate\Http\Request;
use Inertia\Inertia;

class RoleController extends Controller
{
    public function index()
    {
        return Inertia::render('role/index');
    }

    public function data(Request $request)
    {
        // Logic to fetch roles data, similar to UserController's data method
        // This is a placeholder; actual implementation will depend on your Role model and requirements
        $query = Role::query();

        if ($search = $request->search) {
            $query->where('name', 'like', "%$search%");
        }

        if ($request->sort_by && $request->sort_order) {
            $query->orderBy($request->sort_by, $request->sort_order);
        }

        return response()->json(
            $query->paginate($request->per_page ?? 10)
        );
    }

    public function add()
    {
        $permissions = \App\Models\Permission::all()->map(function ($permission) {
            return [
                'id' => $permission->id,
                'name' => $permission->name,
                'model' => $permission->model,
            ];
        });

        return Inertia::render('role/add', [
            'permissions' => $permissions
        ]);
    }
}
