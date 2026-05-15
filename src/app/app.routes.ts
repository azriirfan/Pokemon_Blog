import { Routes } from '@angular/router';

export const routes: Routes = [
    { path: '', redirectTo: '/pokemon', pathMatch: 'full' },
    { path: 'pokemon', loadComponent: () => import('./pokemon-list/pokemon-list').then(m => m.PokemonList) },
    { path: 'pokemon/:id', loadComponent: () => import('./pokemon-detail/pokemon-detail').then(m => m.PokemonDetail) }
];
