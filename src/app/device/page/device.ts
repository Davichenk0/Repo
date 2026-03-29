import { Component, OnInit } from '@angular/core';
import { CreateDevice } from "../create-device/create-device";
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { DeviceDTO } from '../../model/deviceDTO';
import { DeviceService } from '../../../shared/services/device-service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-device',
  imports: [CommonModule, MatDialogModule, MatButtonModule, RouterLink],
  templateUrl: './device.html',
  styleUrl: './device.css',
})
export class DeviceComponent implements OnInit {

  devices: DeviceDTO[] = [];
  loading: boolean = true;
  errorMessage: string = '';

  constructor(private deviceService: DeviceService, private dialog: MatDialog) {}

  ngOnInit(): void {
    this.loadDevices();
  }

  loadDevices(): void {
    this.loading = true;
    this.errorMessage = '';
    this.deviceService.getAll().subscribe({
      next: (data) => {
        console.log('Dispositivos cargados:', data);
        this.devices = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error al cargar dispositivos:', error);
        this.errorMessage = 'Error loading devices';
        this.loading = false;
      }
    });
  }

  openModal() {
    const dialogRef = this.dialog.open(CreateDevice, {
      width: '1000px',
    });

    // Recargar dispositivos cuando se cierre el modal
    dialogRef.afterClosed().subscribe(() => {
      this.loadDevices();
    });
  }
}

