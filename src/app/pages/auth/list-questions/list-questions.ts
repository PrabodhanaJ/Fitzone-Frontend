import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTableModule } from '@angular/material/table';
import { RouterModule } from '@angular/router';
import { ContactService } from '../../../services/contact.service';
import { AuthService } from '../../../services/auth.service';
import { Observable, of } from 'rxjs';

interface ContactQuestion {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  question: string;
  submissionDate: string;
}

@Component({
  selector: 'app-list-questions',
  imports: [
    CommonModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule,
    RouterModule
  ],
  templateUrl: './list-questions.html',
  styleUrl: './list-questions.css'
})
export class ListQuestions implements OnInit {
  // Update displayedColumns to remove firstName/lastName and add fullName
  displayedColumns: string[] = ['id', 'fullName', 'email', 'phoneNumber', 'question', 'submissionDate', 'actions'];
  contactQuestions$: Observable<ContactQuestion[]> = of([]);
  isAdminOrStaff = false;

  constructor(
    private contactService: ContactService,
    private snackBar: MatSnackBar,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.isAdminOrStaff = this.authService.isAdminOrStaff();
    this.loadContactQuestions();
  }

  loadContactQuestions(): void {
    this.contactQuestions$ = this.contactService.getContactQuestions();
  }

  // Add this new method to combine names
  getFullName(question: ContactQuestion): string {
    return `${question.firstName} ${question.lastName}`;
  }

  deleteQuestion(id: number): void {
    if (confirm('Are you sure you want to delete this question?')) {
      this.contactService.deleteContactQuestion(id).subscribe({
        next: () => {
          this.showSuccess('Question deleted successfully');
          this.loadContactQuestions();
        },
        error: (error: { message: any; }) => this.showError(error.message || 'Failed to delete question')
      });
    }
  }

  formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString();
  }

  private showSuccess(message: string): void {
    this.snackBar.open(message, 'Close', { duration: 3000 });
  }

  private showError(message: string): void {
    this.snackBar.open(message, 'Close', { duration: 3000, panelClass: ['error-snackbar'] });
  }
}