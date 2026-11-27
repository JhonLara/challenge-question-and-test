import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroupDirective, Validators } from '@angular/forms';
import { MatTableDataSource } from '@angular/material/table';

import { Client } from '../../interfaces/client';
import { ClientService } from '../../services/client.service';

@Component({
  selector: 'app-registration',
  templateUrl: './registration.component.html',
  styleUrls: ['./registration.component.css']
})
export class RegistrationComponent implements OnInit {
  readonly displayedColumns = [
    'id', 'firstName', 'lastName', 'phone', 'email', 'actions'
  ];

  readonly dataSource = new MatTableDataSource<Client>();

  readonly fields = [
    { name: 'firstName', label: 'Nombre', type: 'text' },
    { name: 'lastName', label: 'Apellido', type: 'text' },
    { name: 'phone', label: 'Teléfono', type: 'tel' },
    { name: 'email', label: 'Email', type: 'email' }
  ];

  readonly form = this.formBuilder.group({
    firstName: ['', [Validators.required, Validators.pattern(/\S/)]],
    lastName: ['', [Validators.required, Validators.pattern(/\S/)]],
    phone: ['', [Validators.required, Validators.pattern(/^[0-9]+$/)]],
    email: ['', [Validators.required, Validators.email]]
  });

  submitted = false;
  formError = '';

  constructor(
    private clientService: ClientService,
    private formBuilder: FormBuilder
  ) {}

  ngOnInit(): void {
    this.getClients();
  }

  onSave(formDirective: FormGroupDirective): void {
    this.submitted = true;
    this.formError = '';
    this.form.markAllAsTouched();

    const missing = this.fields
      .filter(field => !this.form.get(field.name)?.value?.trim())
      .map(field => field.label);

    if (missing.length > 0) {
      this.formError = `Completa los campos obligatorios: ${missing.join(', ')}.`;
      return;
    }

    if (this.form.invalid) {
      this.formError = 'Revisa el teléfono y el email.';
      return;
    }

    const client: Client = { id: 0, ...this.form.value };

    this.clientService.saveClient(client).subscribe({
      next: response => {
        if (response?.success !== true) {
          this.formError = response?.message || 'No se pudo guardar el cliente.';
          return;
        }

        formDirective.resetForm();
        this.submitted = false;
        this.getClients();
      },
      error: () => {
        this.formError = 'No se pudo guardar el cliente.';
      }
    });
  }

  getClients(): void {
    this.clientService.getClients().subscribe({
      next: clients => {
        this.dataSource.data = clients;
      },
      error: () => window.alert('No se pudo cargar la lista de clientes.')
    });
  }

  onDelete(id: number): void {
    if (!window.confirm('¿Deseas eliminar este cliente?')) {
      return;
    }

    this.clientService.deleteClient(id).subscribe({
      next: () => this.getClients(),
      error: error => {
        if (error.status === 404) {
          window.alert('El cliente ya no existe.');
          this.getClients();
          return;
        }

        window.alert('No se pudo eliminar el cliente.');
      }
    });
  }
}
