import { Routes } from '@angular/router';
import { Layout } from './features/layout/layout';
import { FormComponent } from './features/form/form.component';
import { FormUserComponent } from './features/form-user/form-user.component';
import { FormProductComponent } from './features/form-product/form-product.component';
export const routes: Routes = [
    {
        path: 'layout',
        component: Layout,
        children: [
            { path: 'form-product', component: FormProductComponent },

            { path: 'form-user', component: FormUserComponent },



            { path: 'first-tests', component: FormComponent },




            { path: '', redirectTo: 'formulario', pathMatch: 'full' }
        ]
    },
    { path: '', redirectTo: 'layout', pathMatch: 'full' }
];
