/**
 * Copyright (c) 2015-present, Facebook, Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

#import "AppDelegate.h"

// Logging libraries
//TODO FIX FABRIC
//#import <Fabric/Fabric.h>
#import <Stripe/Stripe.h>
// TODO FIX CRASHLYTICS
//#import <Crashlytics/Crashlytics.h>
#import <React/RCTPushNotificationManager.h>

// Linking Library
//#import <React/RCTLinkingManager.h>

// React Native implementation
#import <React/RCTBundleURLProvider.h>
#import <React/RCTRootView.h>
#import <AVFoundation/AVFoundation.h>
#import <AudioToolbox/AudioToolbox.h>

// #import <FBSDKCoreKit/FBSDKCoreKit.h>
// #import <FBSDKLoginKit/FBSDKLoginKit.h>






@implementation AppDelegate
  
#define SYSTEM_VERSION_GREATER_THAN_OR_EQUAL_TO(v)  ([[[UIDevice currentDevice] systemVersion] compare:v options:NSNumericSearch] != NSOrderedAscending)
#define SYSTEM_VERSION_LESS_THAN(v)                 ([[[UIDevice currentDevice] systemVersion] compare:v options:NSNumericSearch] == NSOrderedAscending)

 // - (BOOL)application:(UIApplication *)application openURL:(NSURL *)url
 // sourceApplication:(NSString *)sourceApplication annotation:(id)annotation
 // {
 //   return [RCTLinkingManager application:application openURL:url
 //                       sourceApplication:sourceApplication annotation:annotation];
 // }

 //- (BOOL)application:(UIApplication *)application continueUserActivity:(NSUserActivity *)userActivity
 //restorationHandler:(void (^)(NSArray * _Nullable))restorationHandler
 // {
 //   return [RCTLinkingManager application:application
 //                    continueUserActivity:userActivity
 //                      restorationHandler:restorationHandler];
 // }


//- (BOOL)application:(UIApplication *)application openURL:(NSURL *)url
//  sourceApplication:(NSString *)sourceApplication annotation:(id)annotation
//  {
//    return [RCTLinkingManager application:application openURL:url
//                        sourceApplication:sourceApplication annotation:annotation];
//  }
//
//- (BOOL)application:(UIApplication *)application continueUserActivity:(NSUserActivity *)userActivity
// restorationHandler:(void (^)(NSArray * _Nullable))restorationHandler
//  {
//    return [RCTLinkingManager application:application
//                     continueUserActivity:userActivity
//                       restorationHandler:restorationHandler];
//  }


  
  

- (BOOL)application:(UIApplication *)application didFinishLaunchingWithOptions:(NSDictionary *)launchOptions
  {
    // React Native configuration
    NSURL *jsCodeLocation;
    
    jsCodeLocation = [[RCTBundleURLProvider sharedSettings] jsBundleURLForBundleRoot:@"index" fallbackResource:nil];
    
    RCTRootView *rootView = [[RCTRootView alloc] initWithBundleURL:jsCodeLocation
                                                        moduleName:@"hypremiumapp"
                                                 initialProperties:nil
                                                     launchOptions:launchOptions];
    rootView.backgroundColor = [[UIColor alloc] initWithRed:1.0f green:1.0f blue:1.0f alpha:1];
    
    self.window = [[UIWindow alloc] initWithFrame:[UIScreen mainScreen].bounds];
    UIViewController *rootViewController = [UIViewController new];
    rootViewController.view = rootView;
    self.window.rootViewController = rootViewController;
    [self.window makeKeyAndVisible];
    
    // Our customizations
    
    // TODO FIX FABRIC
//    [Fabric with:@[[Crashlytics class], [STPAPIClient class]]];
    
    
    if( SYSTEM_VERSION_LESS_THAN( @"10.0" ) )
    {
      [[UIApplication sharedApplication] registerUserNotificationSettings:[UIUserNotificationSettings settingsForTypes:(UIUserNotificationTypeSound |    UIUserNotificationTypeAlert | UIUserNotificationTypeBadge) categories:nil]];
      [[UIApplication sharedApplication] registerForRemoteNotifications];
      
    }
    else
    {
      UNUserNotificationCenter *center = [UNUserNotificationCenter currentNotificationCenter];
      center.delegate = self;
      [center requestAuthorizationWithOptions:(UNAuthorizationOptionSound | UNAuthorizationOptionAlert | UNAuthorizationOptionBadge) completionHandler:^(BOOL granted, NSError * _Nullable error)
       {
         if( !error )
         {
           [[UIApplication sharedApplication] registerForRemoteNotifications];  // required to get the app to do anything at all about push notifications
           NSLog( @"Push registration success." );
         }
         else
         {
           NSLog( @"Push registration FAILED" );
           NSLog( @"ERROR: %@ - %@", error.localizedFailureReason, error.localizedDescription );
           NSLog( @"SUGGESTIONS: %@ - %@", error.localizedRecoveryOptions, error.localizedRecoverySuggestion );
         }
       }];
    }
    
    //    [[UIApplication sharedApplication] setMinimumBackgroundFetchInterval:UIApplicationBackgroundFetchIntervalMinimum];
    
    return true;
    //return [[FBSDKApplicationDelegate sharedInstance] application:application
    //                                didFinishLaunchingWithOptions:launchOptions];
  }



  
  
  // MARK: - Push Notification Handling
  
  // Required to register for notifications
- (void)application:(UIApplication *)application didRegisterUserNotificationSettings:(UIUserNotificationSettings *)notificationSettings
  {
    [RCTPushNotificationManager didRegisterUserNotificationSettings:notificationSettings];
  }
  
  // Required for the register event.
- (void)application:(UIApplication *)application didRegisterForRemoteNotificationsWithDeviceToken:(NSData *)deviceToken
  {
    NSLog(@"Received APNs device token: %@", deviceToken);
    [RCTPushNotificationManager didRegisterForRemoteNotificationsWithDeviceToken:deviceToken];
  }
  
  
  // Required for the notification event. You must call the completion handler after handling the remote notification.
- (void)application:(UIApplication *)application didReceiveRemoteNotification:(NSDictionary *)userInfo
fetchCompletionHandler:(void (^)(UIBackgroundFetchResult))completionHandler
  {
    [RCTPushNotificationManager didReceiveRemoteNotification:userInfo fetchCompletionHandler:completionHandler];
    completionHandler(UIBackgroundFetchResultNewData);
  }
  
  // Required for the registrationError event.
- (void)application:(UIApplication *)application didFailToRegisterForRemoteNotificationsWithError:(NSError *)error
  {
    NSLog(@"Failed to Register for Remote Notifications: %@", error.userInfo);
    [RCTPushNotificationManager didFailToRegisterForRemoteNotificationsWithError:error];
  }
  
  // Required for the localNotification event.
- (void)application:(UIApplication *)application didReceiveLocalNotification:(UILocalNotification *)notification
  {
    [RCTPushNotificationManager didReceiveLocalNotification:notification];
  }
  
- (void)userNotificationCenter:(UNUserNotificationCenter *)center
       willPresentNotification:(UNNotification *)notification
         withCompletionHandler:(void (^)(UNNotificationPresentationOptions options))completionHandler
  {
    completionHandler(UNNotificationPresentationOptionAlert);
  }
  
- (void)userNotificationCenter:(UNUserNotificationCenter *)center
didReceiveNotificationResponse:(UNNotificationResponse *)response
         withCompletionHandler:(void (^)())completionHandler
  {
    // if you set a member variable in didReceiveRemoteNotification, you  will know if this is from closed or background
    NSLog(@"%@", response.notification.request.content.userInfo);
  }
  
  
  
  
  // Facebook SDK
  // - (void)applicationDidBecomeActive:(UIApplication *)application {
  //   [FBSDKAppEvents activateApp];
  // }
  
  // - (BOOL)application:(UIApplication *)application openURL:(NSURL *)url sourceApplication:(NSString *)sourceApplication annotation:(id)annotation {
  // return [[FBSDKApplicationDelegate sharedInstance] application:application
  //                                                        openURL:url
  //                                              sourceApplication:sourceApplication
  //                                                     annotation:annotation];
  //}
  
  @end

