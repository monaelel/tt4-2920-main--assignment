import { Component, OnInit } from '@angular/core';
import { Material, MaterialService } from '../../services/material.service';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-material-list',
  imports: [CommonModule, RouterLink],
  templateUrl: './material-list.component.html',
  styleUrl: './material-list.component.scss'
})
export class MaterialListComponent implements OnInit {

  materials: Material[] = [];
  currentUserId: string | null = null;

  constructor(
    private readonly materialService: MaterialService,
    private readonly authService: AuthService,
    private readonly router: Router
  ) {
    if (!this.authService.getToken()) {
      this.router.navigate(['/login']);
    }
  }

  ngOnInit() {
    this.loadMaterials();
    this.authService.getMe().subscribe({
      next: (user: any) => {
        this.currentUserId = user.id;
      },
      error: () => {
        // Maybe handle error or re-auth if needed
      }
    });
  }

  loadMaterials() {
    this.materialService.listAll().subscribe({
      next: (res) => {
        this.materials = res;
      },
      error: () => {
        this.authService.clearToken();
        this.router.navigate(['/login']);
      }
    });
  }

  deleteMaterial(id: string) {
    if (!confirm("Do you want to delete this material?")) {
      return;
    }
    this.materialService.delete(id).subscribe({
      next: () => {
        this.loadMaterials();
      },
      error: (err) => {
        alert(err.error.error);
      }
    });
  }
}
