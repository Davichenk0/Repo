import { Component } from '@angular/core';
import { MENU_ROUTES } from '../../../shared/menu.constants';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-home-manage',
  imports: [RouterLink],
  templateUrl: './home-manage.html',
  styleUrl: './home-manage.css',
})
export class HomeManage {
 menu = MENU_ROUTES;
}
