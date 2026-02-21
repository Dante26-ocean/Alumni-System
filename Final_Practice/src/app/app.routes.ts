import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { LoginComponent } from './login/login.component';
import { DashboardComponent } from './layout/dashboard/dashboard.component';

import { EventBindingComponent } from './pages/event-binding/event-binding.component';
import { TwoWayBindingComponent } from './pages/two-way-binding/two-way-binding.component';
import { ControlFlowComponent } from './pages/control-flow/control-flow.component';
import { PipesComponent } from './pages/pipes/pipes.component';
import { NgContainerComponent } from './pages/ng-container/ng-container.component';
import { TemplateVariablesComponent } from './pages/template-variables/template-variables.component';
import { DependencyInjectionComponent } from './pages/dependency-injection/dependency-injection.component';

const routes: Routes = [
  { path: '', component: LoginComponent },
  {
    path: 'dashboard',
    component: DashboardComponent,
    children: [
      { path: 'event-binding', component: EventBindingComponent },
      { path: 'two-way-binding', component: TwoWayBindingComponent },
      { path: 'control-flow', component: ControlFlowComponent },
      { path: 'pipes', component: PipesComponent },
      { path: 'ng-container', component: NgContainerComponent },
      { path: 'template-variables', component: TemplateVariablesComponent },
      { path: 'dependency-injection', component: DependencyInjectionComponent }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}