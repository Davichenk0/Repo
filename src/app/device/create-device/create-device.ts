import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DeviceService } from '../../../shared/services/device-service';
import { DeviceDTO } from '../../model/deviceDTO';
import { CommonModule } from '@angular/common';
import { MatDialogRef } from '@angular/material/dialog';
import { CategoryService } from '../../../shared/services/category-service';
import { BrandService } from '../../../shared/services/brand-service';

@Component({
  selector: 'app-create-device',
  imports: [FormsModule, CommonModule],
  templateUrl: './create-device.html',
  styleUrl: './create-device.css',
})
export class CreateDevice implements OnInit {
  device: DeviceDTO = {
    deviceId: '',
    name: '',
    categoryId: '',
    brandId: '',
    memory: 0,
    ram: 0,
    camera: 0,
    price: 0,
    screenSize: 0,
    battery: 0,
    imageURL: ''
  };

  categories: any[] = [];
  brands: any[] = [];
  loading: boolean = false;
  successMessage: string = '';
  errorMessage: string = '';
  selectedFile!: File;

  constructor(
    private deviceService: DeviceService,
    private dialogRef: MatDialogRef<CreateDevice>,
    private categoryService: CategoryService,
    private brandService: BrandService
  ) {}

  ngOnInit(): void {
    this.loadCategories();
    this.loadBrands();
  }

  loadCategories(): void {
    this.categoryService.getAll().subscribe({
      next: (data: any[]) => this.categories = data,
      error: () => this.errorMessage = 'Error loading categories'
    });
  }

  loadBrands(): void {
    this.brandService.getAll().subscribe({
      next: (data: any[]) => this.brands = data,
      error: () => this.errorMessage = 'Error loading brands'
    });
  }

  onSubmit(): void {
    if (this.loading) return;

    this.loading = true;
    this.successMessage = '';
    this.errorMessage = '';

    // Crear objeto sin deviceId para el POST
    const deviceData = {
      name: this.device.name,
      categoryId: this.device.categoryId,
      brandId: this.device.brandId,
      memory: this.device.memory,
      ram: this.device.ram,
      camera: this.device.camera,
      price: this.device.price,
      screenSize: this.device.screenSize,
      battery: this.device.battery,
      imageURL: this.device.imageURL
    };

    const formData = new FormData();

  formData.append('name', deviceData.name);
  formData.append('categoryId', deviceData.categoryId);
  formData.append('brandId', deviceData.brandId);
  formData.append('memory', deviceData.memory.toString());
  formData.append('ram', deviceData.ram.toString());
  formData.append('camera', deviceData.camera.toString());
  formData.append('price', deviceData.price.toString());
  formData.append('screenSize', deviceData.screenSize.toString());
  formData.append('battery', deviceData.battery.toString());

  // 🔥 clave: nombre debe ser igual al DTO
  formData.append('imagen', this.selectedFile);

debugger
    console.log('Enviando dispositivo:', deviceData);
    console.log('Token actual:', localStorage.getItem('token') ? 'Presente' : 'NO PRESENTE');

     this.deviceService.createDevice(formData).subscribe({
    next: () => {
      this.successMessage = 'Device creado correctamente';
      this.loading = false;
    },
    error: () => {
      this.errorMessage = 'Error al crear el device';
      this.loading = false;
    }
  });

    // this.deviceService.createDevice(deviceData as DeviceDTO).subscribe({
    //   next: (response) => {
    //     console.log('Respuesta exitosa:', response);
    //     this.successMessage = 'Dispositivo creado exitosamente';
    //     this.resetForm();
    //     this.loading = false;
    //     // Cerrar el modal después de crear el dispositivo
    //     setTimeout(() => {
    //       this.dialogRef.close(response);
    //     }, 1500);
    //   },
    //   error: (error) => {
    //     console.error('Error en la solicitud:', error);
    //     this.errorMessage = error.error?.message || 'Error al crear el dispositivo. Intenta de nuevo.';
    //     this.loading = false;
    //   }
    // });
  }

  resetForm(): void {
    this.device = {
      deviceId: '',
      name: '',
      categoryId: '',
      brandId: '',
      memory: 0,
      ram: 0,
      camera: 0,
      price: 0,
      screenSize: 0,
      battery: 0,
      imageURL: ''
    };
    this.successMessage = '';
    this.errorMessage = '';
  }

  onFileSelected(event: any): void {
  const file = event.target.files[0];
  if (file) {
    this.selectedFile = file;
  }
}
}
