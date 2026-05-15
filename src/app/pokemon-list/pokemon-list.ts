import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { PokemonService, PokemonListItem } from '../pokemon';

@Component({
  selector: 'app-pokemon-list',
  imports: [CommonModule],
  templateUrl: './pokemon-list.html',
  styleUrl: './pokemon-list.scss',
})
export class PokemonList {
  private pokemonService = inject(PokemonService);
  private router = inject(Router);

  pokemonList = signal<PokemonListItem[]>([]);
  loading = signal(true);

  ngOnInit() {
    this.loadPokemon();
  }

  private loadPokemon() {
    this.pokemonService.getPokemonList().subscribe({
      next: (response) => {
        this.pokemonList.set(response.results);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
      }
    });
  }

  viewDetail(pokemon: PokemonListItem) {
    const id = pokemon.url.split('/').filter(Boolean).pop();
    this.router.navigate(['/pokemon', id]);
  }
}
