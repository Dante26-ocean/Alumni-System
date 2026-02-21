import { Routes } from '@angular/router';
import { AddEmployee } from './page/add-employee/add-employee';
import { DataBinding } from './page/data-binding/data-binding';
import { EmployeeList } from './page/employee-list/employee-list';
import { Variables } from './page/variables/variables';

export const routes: Routes = [
    {
    path: 'default',
    redirectTo: 'data-binding',
    pathMatch: 'full'
    },
    {
        path: 'add-employee',
        component: AddEmployee,
    },
    {
        path: 'data-binding',
        component:DataBinding,
    },
    {
        path:'employee-list',
        component:EmployeeList,
    },
    {
        path:'variables',
        component:Variables,
    }
];
