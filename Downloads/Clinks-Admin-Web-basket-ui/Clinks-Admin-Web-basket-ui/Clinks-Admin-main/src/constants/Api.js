// import runtimeEnv from "@mars/heroku-js-runtime-env";

//     const env = runtimeEnv();

    const env = process.env;
    window.Api = {};
    
    // Normalize API base: trim whitespace and remove trailing slashes
    const __rawApiBase = (env.REACT_APP_API_BASE || "").trim();
    const __apiBase = __rawApiBase.replace(/\/+$/, "");
    window.Api.Base                        = __apiBase;
    
    window.Api.User = {};
    
    window.Api.User.Base                    = window.Api.Base + "/user";
    
    window.Api.User.Login                   = window.Api.User.Base + "/login";
    window.Api.User.Logout                  = window.Api.User.Base + "/logout";
    window.Api.User.Info                    = window.Api.User.Base + "/info";
    window.Api.User.RequestResetPassword    = window.Api.User.Base + "/request-reset-password";
    window.Api.User.ResetPassword           = window.Api.User.Base + "/reset-password";
    window.Api.User.RefreshToken            = window.Api.User.Base + "/refresh-token";

    window.Api.Venues                       = window.Api.Base + "/venues";
    window.Api.Orders                       = window.Api.Base + "/orders";
    window.Api.DeliveryRequests             = window.Api.Base + "/delivery-requests";
    window.Api.TestOrder                    = window.Api.Base + "/testorder";
    window.Api.Drivers                      = window.Api.Base + "/drivers/";
    window.Api.Customers                    = window.Api.Base + "/customers";
    window.Api.Payments                     = window.Api.Base + "/payments";
    window.Api.DriverPayments               = window.Api.Base + "/driver-payments";


    window.Api.Items                        = window.Api.Base + "/items";
    window.Api.Companies                    = window.Api.Base + "/companies";
    window.Api.CompanyMembers               = window.Api.Base + "/company-members";
    window.Api.Staff                        = window.Api.Base + "/staff";
    window.Api.Categories                   = window.Api.Base + "/categories";
    window.Api.MenuCategories               = window.Api.Base + "/menu-categories"
    window.Api.Menus                        = window.Api.Base + "/menus";
    window.Api.MenuItems                    = window.Api.Base + "/menu-items";

    window.Api.Admins                       = window.Api.Base + "/admins";
    window.Api.Settings                     = window.Api.Base + "/settings";


    window.Api.AllTimeStats                 = window.Api.Base + "/all-time-stats";
    window.Api.DailyStats                   = window.Api.Base + "/daily-stats";

    window.Api.DeliveryDistances            = window.Api.Base + "/delivery-distances";

    window.Api.StripeConnect                = window.Api.Base + "/stripe-connect";


    
    
    window.Api.Images                       = window.Api.Base + "/images";
    
    window.Api.StripePublishableKey         = env.REACT_APP_STRIPE_PUBLISHABLE_KEY
    
    window.Api.CloudFrontBaseUrl            = env.REACT_APP_CLOUDFRONT_BASE_URL

    // Baskets / Hampers API
    window.Api.Baskets                      = window.Api.Base + "/baskets";
    window.Api.BasketItems                  = window.Api.Base + "/basket-items";




   


