import { Component, OnInit } from '@angular/core';
import { ActivityService } from '../../services/activity.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  // We can keep the variable name for simplicity, but it will hold the cat fact response.
  apiData: any = null;
  isLoading = false;
  errorMessage: string = '';

  constructor(private activityService: ActivityService) { }

  ngOnInit(): void {
    // Fetch an initial fact when the component loads
    this.fetchData();
  }

  fetchData(): void {
    this.isLoading = true;
    this.errorMessage = '';
    this.apiData = null;

    this.activityService.getRandomActivity().subscribe({
      next: (data) => {
        // The 'data' variable now holds the response: { fact: "...", length: ... }
        this.apiData = data;
        this.isLoading = false;
      },
      error: () => {
        this.errorMessage = 'Could not fetch data from the API. Please try again later.';
        this.isLoading = false;
      }
    });
  }
}