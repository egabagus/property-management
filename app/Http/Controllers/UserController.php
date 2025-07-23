<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Redirect;
use Inertia\Inertia;

class UserController extends Controller
{
    public function index()
    {
        return Inertia::render('user/index');
    }

    public function data(Request $request)
    {
        $query = User::query();

        if ($search = $request->search) {
            $query->where('name', 'like', "%$search%")
                ->orWhere('email', 'like', "%$search%");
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
        return Inertia::render('user/add');
    }

    public function create(Request $request)
    {
        try {
            $data = $request->validate([
                'name' => 'required|string|max:255',
                'email' => 'required|string|email|max:255|unique:users',
                'password' => 'required|string|min:8',
            ]);
    
            $data['password'] = bcrypt($data['password']);
    
            User::create($data);
    
            return Redirect::route('users.index')->with('success', 'User created successfully.');
        } catch (\Exception $e) {
            return Redirect::back()->withErrors(['error' => 'Failed to create user: ' . $e->getMessage()]);
        }
    }

    public function edit($id)
    {
        $user = User::findOrFail($id);
        return Inertia::render('user/edit', ['user' => $user]);
    }

    public function update(Request $request, $id)
    {
        try {
            $user = User::findOrFail($id);
            $data = $request->validate([
                'name' => 'required|string|max:255',
                'email' => 'required|string|email|max:255|unique:users,email,' . $user->id,
                'password' => 'nullable|string|min:8',
            ]);

            if ($request->filled('password')) {
                $data['password'] = bcrypt($data['password']);
            } else {
                unset($data['password']);
            }

            $user->update($data);

            return Redirect::route('users.index')->with('success', 'User updated successfully.');
        } catch (\Exception $e) {
            return Redirect::back()->withErrors(['error' => 'Failed to update user: ' . $e->getMessage()]);
        }
    }

    public function delete($id)
    {
        try {
            $user = User::findOrFail($id);
            $user->delete();
            return Redirect::route('users.index')->with('success', 'User deleted successfully.');
        } catch (\Exception $e) {
            return Redirect::back()->withErrors(['error' => 'Failed to delete user: ' . $e->getMessage()]);
        }
    }
}
