import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { LoginComponent } from './pages/log-in/log-in';
import { CustomerRegistration } from './pages/customer-registration/customer-registration';
import { MyAccount } from './pages/my-account/my-account';
import { RoleGuard } from './services/guard.services/role.guard';
import { AdminStaffGuard } from './services/guard.services/admin-staff.guard';
import { CustomerGuard } from './services/guard.services/customer.guard';
import { AdminStaffDashboard } from './pages/dashboards/admin-staff-dashboard/admin-staff-dashboard';
import { CustomerDashboard } from './pages/dashboards/customer-dashboard/customer-dashboard';
import { AuthGuard } from './services/guard.services/auth.guard';
import { StaffManagement } from './pages/auth/staff/staff-management/staff-management';
import { StaffRegister } from './pages/auth/staff/staff-register/staff-register';
import { ServiceList } from './pages/auth/service-management/service-list/service-list';
import { ServiceAdd } from './pages/auth/service-management/service-add/service-add';
import { Services } from './pages/services/services';
import { Membership } from './pages/membership/membership';
import { MembershipTierManagement } from './pages/auth/membershipTier-management/membership-tier-management/membership-tier-management';
import { MembershipTierForm } from './pages/auth/membershipTier-management/membership-tier-form/membership-tier-form';
import { Trainers } from './pages/trainers/trainers';
import { TrainersList } from './pages/auth/trainers-management/trainers-list/trainers-list';
import { TrainersAdd } from './pages/auth/trainers-management/trainers-add/trainers-add';
import { ContactUs } from './pages/contact-us/contact-us';
import { ListQuestions } from './pages/auth/list-questions/list-questions';
import { ListBlog } from './pages/auth/blog-management/list-blog/list-blog';
import { AddBlog } from './pages/auth/blog-management/add-blog/add-blog';
import { BlogHome } from './pages/blog/blog-home/blog-home';
import {  BlogCategoryComponent } from './pages/blog/blog-category/blog-category';
import { BlogPostComponent } from './pages/blog/blog-post/blog-post';
import { AdminQueriesComponent } from './pages/auth/query/admin-query-management/admin-query-management';
import { StaffQueriesComponent } from './pages/auth/query/staff-query/staff-query';
import { TempComponent } from './temp-component/temp-component';

export const routes: Routes = [
    { path: '', redirectTo: 'home', pathMatch: 'full' },
    { path: 'home', component: Home },
    { path: 'login', component: LoginComponent },
    { path: 'register', component: CustomerRegistration },
    { path: 'services/:category', component: Services },
    { path: 'membership', component: Membership },
    { path: 'trainers', component: Trainers },
    { path: 'contact-us', component: ContactUs }, //TempComponent
    { path: 'temp', component: TempComponent },
    {
        path: 'blog',
        children: [
            { path: '', component: BlogHome },
            { path: 'category/:category', component: BlogCategoryComponent },
            { path: 'post/:id', component: BlogPostComponent}
        ]
    },
    {
        path: 'account',
        component: MyAccount,
        canActivate: [AuthGuard],
        children: [
            { path: '', canActivate: [RoleGuard], component: MyAccount }, // Add this to avoid empty route error
            { path: 'dashboard', component: AdminStaffDashboard, canActivate: [AdminStaffGuard] },
            { path: 'me', component: CustomerDashboard, canActivate: [CustomerGuard] }
        ]
    },
    {
        path: 'auth',
        children: [
            { path: 'staff-management', component: StaffManagement, canActivate: [AdminStaffGuard] },
            { path: 'add-staff', component: StaffRegister, canActivate: [AdminStaffGuard] },
            { path: 'list-services', component: ServiceList, canActivate: [AdminStaffGuard] },
            { path: 'add-service', component: ServiceAdd, canActivate: [AdminStaffGuard] },
            { path: 'edit-service/:id', component: ServiceAdd, canActivate: [AdminStaffGuard] },
            { path: 'list-membership', component: MembershipTierManagement, canActivate: [AdminStaffGuard] },
            { path: 'add-membership-tier', component: MembershipTierForm, canActivate: [AdminStaffGuard] },
            { path: 'edit-membership-tier/:id', component: MembershipTierForm, canActivate: [AdminStaffGuard] },
            { path: 'list-trainers', component: TrainersList, canActivate: [AdminStaffGuard] },
            { path: 'add-trainer', component: TrainersAdd, canActivate: [AdminStaffGuard] },
            { path: 'edit-trainer/:id', component: TrainersAdd, canActivate: [AdminStaffGuard] },
            { path: 'list-questions', component: ListQuestions, canActivate: [AdminStaffGuard] },
            { path: 'list-blog', component: ListBlog, canActivate: [AdminStaffGuard] },
            { path: 'add-blog', component: AddBlog, canActivate: [AdminStaffGuard] },
            
            { path: 'query', component: AdminQueriesComponent, canActivate: [AdminStaffGuard] },
            { path: 'staff-query', component: StaffQueriesComponent, canActivate: [AdminStaffGuard] },
            // { path: 'list-membership', component: MembershipManagement, canActivate: [AdminStaffGuard]},

        ]
    }
];
 

// AdminQueriesComponent  staff-query  StaffQueriesComponent
