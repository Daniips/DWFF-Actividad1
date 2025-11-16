import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrls: ['./contact.css']
})
export class Contact {
  contactForm: FormGroup;
  submitted = false;
  showSuccessMessage = false;

  constructor(private fb: FormBuilder) {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^[0-9]{9,15}$/)]],
      subject: ['', [Validators.required]],
      message: ['', [Validators.required, Validators.minLength(10)]],
      preferredContact: ['email', [Validators.required]],
      acceptTerms: [false, [Validators.requiredTrue]]
    });
  }

  get f() {
    return this.contactForm.controls;
  }

  onSubmit() {
    this.submitted = true;

    if (this.contactForm.invalid) {
      return;
    }

    this.showSuccessMessage = true;
    const formData = this.contactForm.value;
    alert(`¡Gracias ${formData.name}! Tu solicitud ha sido enviada correctamente. Nos pondremos en contacto contigo pronto a través de ${formData.preferredContact === 'email' ? 'email' : 'teléfono'}.`);

    this.contactForm.reset({
      preferredContact: 'email',
      acceptTerms: false
    });
    this.submitted = false;

    setTimeout(() => {
      this.showSuccessMessage = false;
    }, 5000);
  }
}
