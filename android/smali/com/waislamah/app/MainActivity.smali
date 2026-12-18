.class public Lcom/waislamah/app/MainActivity;
.super Landroid/app/Activity;
.source "MainActivity.java"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/waislamah/app/MainActivity$Bridge;
    }
.end annotation


# static fields
.field private static final REQ_GEO:I = 0xb

.field private static final REQ_STARTUP:I = 0xa

.field private static final START_URL:Ljava/lang/String; = "https://waslamah.local/www/index.html"


# instance fields
.field private assetServer:Lcom/waislamah/app/AssetServer;

.field private fellBackToFile:Z

.field private geoCallback:Landroid/webkit/GeolocationPermissions$Callback;

.field private geoOrigin:Ljava/lang/String;

.field private lastBackAt:J

.field private pendingRoute:Ljava/lang/String;

.field private webView:Landroid/webkit/WebView;


# direct methods
.method public constructor <init>()V
    .locals 0

    .line 31
    invoke-direct {p0}, Landroid/app/Activity;-><init>()V

    return-void
.end method

.method static synthetic access$000(Lcom/waislamah/app/MainActivity;)Z
    .locals 0

    .line 31
    invoke-direct {p0}, Lcom/waislamah/app/MainActivity;->hasLocation()Z

    move-result p0

    return p0
.end method

.method static synthetic access$1000(Lcom/waislamah/app/MainActivity;)J
    .locals 2

    .line 31
    iget-wide v0, p0, Lcom/waislamah/app/MainActivity;->lastBackAt:J

    return-wide v0
.end method

.method static synthetic access$1002(Lcom/waislamah/app/MainActivity;J)J
    .locals 0

    .line 31
    iput-wide p1, p0, Lcom/waislamah/app/MainActivity;->lastBackAt:J

    return-wide p1
.end method

.method static synthetic access$102(Lcom/waislamah/app/MainActivity;Landroid/webkit/GeolocationPermissions$Callback;)Landroid/webkit/GeolocationPermissions$Callback;
    .locals 0

    .line 31
    iput-object p1, p0, Lcom/waislamah/app/MainActivity;->geoCallback:Landroid/webkit/GeolocationPermissions$Callback;

    return-object p1
.end method

.method static synthetic access$202(Lcom/waislamah/app/MainActivity;Ljava/lang/String;)Ljava/lang/String;
    .locals 0

    .line 31
    iput-object p1, p0, Lcom/waislamah/app/MainActivity;->geoOrigin:Ljava/lang/String;

    return-object p1
.end method

.method static synthetic access$300(Lcom/waislamah/app/MainActivity;)Lcom/waislamah/app/AssetServer;
    .locals 0

    .line 31
    iget-object p0, p0, Lcom/waislamah/app/MainActivity;->assetServer:Lcom/waislamah/app/AssetServer;

    return-object p0
.end method

.method static synthetic access$400(Lcom/waislamah/app/MainActivity;)Z
    .locals 0

    .line 31
    iget-boolean p0, p0, Lcom/waislamah/app/MainActivity;->fellBackToFile:Z

    return p0
.end method

.method static synthetic access$402(Lcom/waislamah/app/MainActivity;Z)Z
    .locals 0

    .line 31
    iput-boolean p1, p0, Lcom/waislamah/app/MainActivity;->fellBackToFile:Z

    return p1
.end method

.method static synthetic access$500(Lcom/waislamah/app/MainActivity;)Ljava/lang/String;
    .locals 0

    .line 31
    iget-object p0, p0, Lcom/waislamah/app/MainActivity;->pendingRoute:Ljava/lang/String;

    return-object p0
.end method

.method static synthetic access$600(Lcom/waislamah/app/MainActivity;Ljava/lang/String;)V
    .locals 0

    .line 31
    invoke-direct {p0, p1}, Lcom/waislamah/app/MainActivity;->openRoute(Ljava/lang/String;)V

    return-void
.end method

.method static synthetic access$700(Lcom/waislamah/app/MainActivity;)Landroid/webkit/WebView;
    .locals 0

    .line 31
    iget-object p0, p0, Lcom/waislamah/app/MainActivity;->webView:Landroid/webkit/WebView;

    return-object p0
.end method

.method static synthetic access$800(Lcom/waislamah/app/MainActivity;)V
    .locals 0

    .line 31
    invoke-direct {p0}, Lcom/waislamah/app/MainActivity;->openExactAlarmSettings()V

    return-void
.end method

.method static synthetic access$900(Lcom/waislamah/app/MainActivity;)V
    .locals 0

    .line 31
    invoke-direct {p0}, Lcom/waislamah/app/MainActivity;->askNotificationsAndAlarms()V

    return-void
.end method

.method private askForExactAlarms()V
    .locals 5

    .line 263
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    const/16 v1, 0x1f

    if-ge v0, v1, :cond_0

    return-void

    .line 264
    :cond_0
    const-string v0, "alarm"

    invoke-virtual {p0, v0}, Lcom/waislamah/app/MainActivity;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    move-result-object v0

    check-cast v0, Landroid/app/AlarmManager;

    .line 265
    if-nez v0, :cond_1

    return-void

    .line 266
    :cond_1
    const-string v1, "waislamah"

    const/4 v2, 0x0

    invoke-virtual {p0, v1, v2}, Lcom/waislamah/app/MainActivity;->getSharedPreferences(Ljava/lang/String;I)Landroid/content/SharedPreferences;

    move-result-object v1

    .line 267
    const-string v3, "asked_exact"

    invoke-interface {v1, v3, v2}, Landroid/content/SharedPreferences;->getBoolean(Ljava/lang/String;Z)Z

    move-result v2

    .line 268
    sget v4, Landroid/os/Build$VERSION;->SDK_INT:I

    invoke-virtual {v0}, Landroid/app/AlarmManager;->canScheduleExactAlarms()Z

    move-result v0

    invoke-static {v4, v0, v2}, Lcom/waislamah/app/PermFlow;->shouldOpenExactAlarmSettings(IZZ)Z

    move-result v0

    if-nez v0, :cond_2

    return-void

    .line 269
    :cond_2
    invoke-interface {v1}, Landroid/content/SharedPreferences;->edit()Landroid/content/SharedPreferences$Editor;

    move-result-object v0

    const/4 v1, 0x1

    invoke-interface {v0, v3, v1}, Landroid/content/SharedPreferences$Editor;->putBoolean(Ljava/lang/String;Z)Landroid/content/SharedPreferences$Editor;

    move-result-object v0

    invoke-interface {v0}, Landroid/content/SharedPreferences$Editor;->apply()V

    .line 272
    :try_start_0
    new-instance v0, Landroid/app/AlertDialog$Builder;

    invoke-direct {v0, p0}, Landroid/app/AlertDialog$Builder;-><init>(Landroid/content/Context;)V

    const-string v1, "\u062e\u0644\u0651\u064a \u0627\u0644\u0623\u0630\u0627\u0646 \u064a\u062c\u064a \u0641\u064a \u0648\u0642\u062a\u0647"

    .line 273
    invoke-virtual {v0, v1}, Landroid/app/AlertDialog$Builder;->setTitle(Ljava/lang/CharSequence;)Landroid/app/AlertDialog$Builder;

    move-result-object v0

    const-string v1, "\u0639\u0634\u0627\u0646 \u0627\u0644\u0623\u0630\u0627\u0646 \u064a\u0648\u0635\u0644 \u0641\u064a \u0646\u0641\u0633 \u0627\u0644\u062f\u0642\u064a\u0642\u0629 \u0627\u0644\u0644\u064a \u0645\u0643\u062a\u0648\u0628\u0629 \u0641\u064a \u0627\u0644\u062a\u0637\u0628\u064a\u0642\u060c \u0645\u062d\u062a\u0627\u062c\u064a\u0646 \u0625\u0630\u0646 \u0627\u0644\u0645\u0646\u0628\u0647\u0627\u062a \u0627\u0644\u062f\u0642\u064a\u0642\u0629. \u0645\u0646 \u063a\u064a\u0631 \u0627\u0644\u0625\u0630\u0646 \u062f\u0647 \u0623\u0646\u062f\u0631\u0648\u064a\u062f \u0628\u064a\u0623\u062e\u0651\u0631 \u0627\u0644\u0623\u0630\u0627\u0646 \u062f\u0642\u0627\u064a\u0642\u060c \u0648\u0645\u0645\u0643\u0646 \u0645\u064a\u062c\u064a\u0634 \u062e\u0627\u0644\u0635 \u0648\u0627\u0644\u062a\u0644\u064a\u0641\u0648\u0646 \u0646\u0627\u064a\u0645. \u0641\u064a \u0627\u0644\u0634\u0627\u0634\u0629 \u0627\u0644\u0644\u064a \u0647\u062a\u0641\u062a\u062d \u0634\u063a\u0651\u0644 \u00ab\u0627\u0644\u0645\u0646\u0628\u0647\u0627\u062a \u0648\u0627\u0644\u062a\u0630\u0643\u064a\u0631\u0627\u062a\u00bb (Alarms & reminders) \u0644\u0648\u0627\u0633\u0644\u0627\u0645\u0627\u0647."

    .line 274
    invoke-virtual {v0, v1}, Landroid/app/AlertDialog$Builder;->setMessage(Ljava/lang/CharSequence;)Landroid/app/AlertDialog$Builder;

    move-result-object v0

    const-string v1, "\u0627\u0641\u062a\u062d \u0627\u0644\u0625\u0639\u062f\u0627\u062f\u0627\u062a"

    new-instance v2, Lcom/waislamah/app/MainActivity$5;

    invoke-direct {v2, p0}, Lcom/waislamah/app/MainActivity$5;-><init>(Lcom/waislamah/app/MainActivity;)V

    .line 277
    invoke-virtual {v0, v1, v2}, Landroid/app/AlertDialog$Builder;->setPositiveButton(Ljava/lang/CharSequence;Landroid/content/DialogInterface$OnClickListener;)Landroid/app/AlertDialog$Builder;

    move-result-object v0

    const-string v1, "\u0645\u0634 \u062f\u0644\u0648\u0642\u062a\u064a"

    .line 282
    const/4 v2, 0x0

    invoke-virtual {v0, v1, v2}, Landroid/app/AlertDialog$Builder;->setNegativeButton(Ljava/lang/CharSequence;Landroid/content/DialogInterface$OnClickListener;)Landroid/app/AlertDialog$Builder;

    move-result-object v0

    .line 283
    invoke-virtual {v0}, Landroid/app/AlertDialog$Builder;->show()Landroid/app/AlertDialog;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 287
    goto :goto_0

    .line 284
    :catch_0
    move-exception v0

    .line 285
    const-string v1, "Waislamah"

    const-string v2, "exact alarm dialog failed"

    invoke-static {v1, v2, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 286
    invoke-direct {p0}, Lcom/waislamah/app/MainActivity;->openExactAlarmSettings()V

    .line 288
    :goto_0
    return-void
.end method

.method private askForPermissions()V
    .locals 0

    .line 247
    return-void
.end method

.method private askNotificationsAndAlarms()V
    .locals 7

    .line 250
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    const/16 v1, 0x21

    const-string v2, "android.permission.POST_NOTIFICATIONS"

    const/4 v3, 0x1

    const/4 v4, 0x0

    if-lt v0, v1, :cond_1

    .line 251
    invoke-virtual {p0, v2}, Lcom/waislamah/app/MainActivity;->checkSelfPermission(Ljava/lang/String;)I

    move-result v0

    if-nez v0, :cond_0

    goto :goto_0

    :cond_0
    move v0, v4

    goto :goto_1

    :cond_1
    :goto_0
    move v0, v3

    .line 252
    :goto_1
    const-string v1, "waislamah"

    invoke-virtual {p0, v1, v4}, Lcom/waislamah/app/MainActivity;->getSharedPreferences(Ljava/lang/String;I)Landroid/content/SharedPreferences;

    move-result-object v1

    .line 253
    const-string v5, "asked_notifications"

    invoke-interface {v1, v5, v4}, Landroid/content/SharedPreferences;->getInt(Ljava/lang/String;I)I

    move-result v4

    .line 254
    sget v6, Landroid/os/Build$VERSION;->SDK_INT:I

    invoke-static {v6, v0, v4}, Lcom/waislamah/app/PermFlow;->shouldAskNotifications(IZI)Z

    move-result v0

    if-eqz v0, :cond_2

    .line 255
    invoke-interface {v1}, Landroid/content/SharedPreferences;->edit()Landroid/content/SharedPreferences$Editor;

    move-result-object v0

    add-int/2addr v4, v3

    invoke-interface {v0, v5, v4}, Landroid/content/SharedPreferences$Editor;->putInt(Ljava/lang/String;I)Landroid/content/SharedPreferences$Editor;

    move-result-object v0

    invoke-interface {v0}, Landroid/content/SharedPreferences$Editor;->apply()V

    .line 256
    filled-new-array {v2}, [Ljava/lang/String;

    move-result-object v0

    const/16 v1, 0xa

    invoke-virtual {p0, v0, v1}, Lcom/waislamah/app/MainActivity;->requestPermissions([Ljava/lang/String;I)V

    .line 257
    return-void

    .line 259
    :cond_2
    invoke-direct {p0}, Lcom/waislamah/app/MainActivity;->askForExactAlarms()V

    .line 260
    return-void
.end method

.method private hasLocation()Z
    .locals 1

    .line 235
    nop

    .line 236
    const-string v0, "android.permission.ACCESS_FINE_LOCATION"

    invoke-virtual {p0, v0}, Lcom/waislamah/app/MainActivity;->checkSelfPermission(Ljava/lang/String;)I

    move-result v0

    if-eqz v0, :cond_1

    .line 237
    const-string v0, "android.permission.ACCESS_COARSE_LOCATION"

    invoke-virtual {p0, v0}, Lcom/waislamah/app/MainActivity;->checkSelfPermission(Ljava/lang/String;)I

    move-result v0

    if-nez v0, :cond_0

    goto :goto_0

    :cond_0
    const/4 v0, 0x0

    goto :goto_1

    :cond_1
    :goto_0
    const/4 v0, 0x1

    .line 236
    :goto_1
    return v0
.end method

.method private openExactAlarmSettings()V
    .locals 4

    .line 292
    :try_start_0
    new-instance v0, Landroid/content/Intent;

    const-string v1, "android.settings.REQUEST_SCHEDULE_EXACT_ALARM"

    new-instance v2, Ljava/lang/StringBuilder;

    invoke-direct {v2}, Ljava/lang/StringBuilder;-><init>()V

    const-string v3, "package:"

    invoke-virtual {v2, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object v2

    invoke-virtual {p0}, Lcom/waislamah/app/MainActivity;->getPackageName()Ljava/lang/String;

    move-result-object v3

    invoke-virtual {v2, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object v2

    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v2

    invoke-static {v2}, Landroid/net/Uri;->parse(Ljava/lang/String;)Landroid/net/Uri;

    move-result-object v2

    invoke-direct {v0, v1, v2}, Landroid/content/Intent;-><init>(Ljava/lang/String;Landroid/net/Uri;)V

    invoke-virtual {p0, v0}, Lcom/waislamah/app/MainActivity;->startActivity(Landroid/content/Intent;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 299
    goto :goto_0

    .line 293
    :catch_0
    move-exception v0

    .line 294
    const-string v1, "Waislamah"

    const-string v2, "cannot open exact alarm settings"

    invoke-static {v1, v2, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 296
    :try_start_1
    new-instance v0, Landroid/content/Intent;

    const-string v1, "android.settings.SETTINGS"

    invoke-direct {v0, v1}, Landroid/content/Intent;-><init>(Ljava/lang/String;)V

    invoke-virtual {p0, v0}, Lcom/waislamah/app/MainActivity;->startActivity(Landroid/content/Intent;)V
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_1

    .line 298
    goto :goto_0

    .line 297
    :catch_1
    move-exception v0

    .line 300
    :goto_0
    return-void
.end method

.method private openRoute(Ljava/lang/String;)V
    .locals 3

    .line 197
    iget-object v0, p0, Lcom/waislamah/app/MainActivity;->webView:Landroid/webkit/WebView;

    if-nez v0, :cond_0

    .line 198
    iput-object p1, p0, Lcom/waislamah/app/MainActivity;->pendingRoute:Ljava/lang/String;

    .line 199
    return-void

    .line 201
    :cond_0
    const-string v0, "#/"

    invoke-virtual {p1, v0}, Ljava/lang/String;->startsWith(Ljava/lang/String;)Z

    move-result v1

    const-string v2, ""

    if-nez v1, :cond_1

    new-instance v1, Ljava/lang/StringBuilder;

    invoke-direct {v1}, Ljava/lang/StringBuilder;-><init>()V

    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object v0

    const-string v1, "^#?/?"

    invoke-virtual {p1, v1, v2}, Ljava/lang/String;->replaceFirst(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object p1

    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object p1

    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object p1

    .line 202
    :cond_1
    const-string v0, "\'"

    invoke-virtual {p1, v0, v2}, Ljava/lang/String;->replace(Ljava/lang/CharSequence;Ljava/lang/CharSequence;)Ljava/lang/String;

    move-result-object p1

    .line 203
    iget-object v0, p0, Lcom/waislamah/app/MainActivity;->webView:Landroid/webkit/WebView;

    new-instance v1, Lcom/waislamah/app/MainActivity$4;

    invoke-direct {v1, p0, p1}, Lcom/waislamah/app/MainActivity$4;-><init>(Lcom/waislamah/app/MainActivity;Ljava/lang/String;)V

    invoke-virtual {v0, v1}, Landroid/webkit/WebView;->post(Ljava/lang/Runnable;)Z

    .line 208
    const/4 p1, 0x0

    iput-object p1, p0, Lcom/waislamah/app/MainActivity;->pendingRoute:Ljava/lang/String;

    .line 209
    return-void
.end method

.method static parseLong(Ljava/lang/String;)J
    .locals 2

    .line 465
    if-nez p0, :cond_0

    :try_start_0
    const-string p0, ""

    goto :goto_0

    :cond_0
    invoke-virtual {p0}, Ljava/lang/String;->trim()Ljava/lang/String;

    move-result-object p0

    :goto_0
    invoke-static {p0}, Ljava/lang/Long;->parseLong(Ljava/lang/String;)J

    move-result-wide v0
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    return-wide v0

    .line 466
    :catch_0
    move-exception p0

    .line 467
    const-wide/16 v0, 0x0

    return-wide v0
.end method

.method private setupWindow()V
    .locals 4

    .line 217
    invoke-virtual {p0}, Lcom/waislamah/app/MainActivity;->getWindow()Landroid/view/Window;

    move-result-object v0

    .line 218
    new-instance v1, Landroid/graphics/drawable/ColorDrawable;

    const/high16 v2, -0x1000000

    invoke-direct {v1, v2}, Landroid/graphics/drawable/ColorDrawable;-><init>(I)V

    invoke-virtual {v0, v1}, Landroid/view/Window;->setBackgroundDrawable(Landroid/graphics/drawable/Drawable;)V

    .line 219
    invoke-virtual {v0, v2}, Landroid/view/Window;->setStatusBarColor(I)V

    .line 220
    invoke-virtual {v0, v2}, Landroid/view/Window;->setNavigationBarColor(I)V

    .line 221
    sget v1, Landroid/os/Build$VERSION;->SDK_INT:I

    const/16 v2, 0x1e

    const/4 v3, 0x1

    if-lt v1, v2, :cond_0

    .line 222
    invoke-virtual {v0, v3}, Landroid/view/Window;->setDecorFitsSystemWindows(Z)V

    goto :goto_0

    .line 224
    :cond_0
    invoke-virtual {v0}, Landroid/view/Window;->getDecorView()Landroid/view/View;

    move-result-object v1

    const/16 v2, 0x100

    invoke-virtual {v1, v2}, Landroid/view/View;->setSystemUiVisibility(I)V

    .line 226
    :goto_0
    sget v1, Landroid/os/Build$VERSION;->SDK_INT:I

    const/16 v2, 0x1c

    if-lt v1, v2, :cond_1

    .line 227
    invoke-virtual {v0}, Landroid/view/Window;->getAttributes()Landroid/view/WindowManager$LayoutParams;

    move-result-object v1

    .line 228
    iput v3, v1, Landroid/view/WindowManager$LayoutParams;->layoutInDisplayCutoutMode:I

    .line 230
    invoke-virtual {v0, v1}, Landroid/view/Window;->setAttributes(Landroid/view/WindowManager$LayoutParams;)V

    .line 232
    :cond_1
    return-void
.end method


# virtual methods
.method public onBackPressed()V
    .locals 3

    .line 479
    iget-object v0, p0, Lcom/waislamah/app/MainActivity;->webView:Landroid/webkit/WebView;

    if-nez v0, :cond_0

    .line 480
    invoke-super {p0}, Landroid/app/Activity;->onBackPressed()V

    .line 481
    return-void

    .line 483
    :cond_0
    invoke-virtual {v0}, Landroid/webkit/WebView;->canGoBack()Z

    move-result v0

    if-eqz v0, :cond_1

    .line 484
    iget-object v0, p0, Lcom/waislamah/app/MainActivity;->webView:Landroid/webkit/WebView;

    invoke-virtual {v0}, Landroid/webkit/WebView;->goBack()V

    .line 485
    return-void

    .line 488
    :cond_1
    iget-object v0, p0, Lcom/waislamah/app/MainActivity;->webView:Landroid/webkit/WebView;

    new-instance v1, Lcom/waislamah/app/MainActivity$6;

    invoke-direct {v1, p0}, Lcom/waislamah/app/MainActivity$6;-><init>(Lcom/waislamah/app/MainActivity;)V

    const-string v2, "(function(){var h=location.hash||\'\';if(h&&h!==\'#/\'&&h!==\'#\'){location.hash=\'#/\';return \'home\';}return \'root\';})()"

    invoke-virtual {v0, v2, v1}, Landroid/webkit/WebView;->evaluateJavascript(Ljava/lang/String;Landroid/webkit/ValueCallback;)V

    .line 504
    return-void
.end method

.method protected onCreate(Landroid/os/Bundle;)V
    .locals 4

    .line 48
    invoke-super {p0, p1}, Landroid/app/Activity;->onCreate(Landroid/os/Bundle;)V

    .line 50
    invoke-static {p0}, Lcom/waislamah/app/Notifications;->ensure(Landroid/content/Context;)V

    .line 51
    invoke-direct {p0}, Lcom/waislamah/app/MainActivity;->setupWindow()V

    .line 52
    new-instance v0, Lcom/waislamah/app/AssetServer;

    invoke-virtual {p0}, Lcom/waislamah/app/MainActivity;->getAssets()Landroid/content/res/AssetManager;

    move-result-object v1

    invoke-direct {v0, v1}, Lcom/waislamah/app/AssetServer;-><init>(Landroid/content/res/AssetManager;)V

    iput-object v0, p0, Lcom/waislamah/app/MainActivity;->assetServer:Lcom/waislamah/app/AssetServer;

    .line 54
    new-instance v0, Landroid/webkit/WebView;

    invoke-direct {v0, p0}, Landroid/webkit/WebView;-><init>(Landroid/content/Context;)V

    iput-object v0, p0, Lcom/waislamah/app/MainActivity;->webView:Landroid/webkit/WebView;

    .line 55
    const/high16 v1, -0x1000000

    invoke-virtual {v0, v1}, Landroid/webkit/WebView;->setBackgroundColor(I)V

    .line 56
    iget-object v0, p0, Lcom/waislamah/app/MainActivity;->webView:Landroid/webkit/WebView;

    new-instance v1, Landroid/view/ViewGroup$LayoutParams;

    const/4 v2, -0x1

    invoke-direct {v1, v2, v2}, Landroid/view/ViewGroup$LayoutParams;-><init>(II)V

    invoke-virtual {v0, v1}, Landroid/webkit/WebView;->setLayoutParams(Landroid/view/ViewGroup$LayoutParams;)V

    .line 59
    iget-object v0, p0, Lcom/waislamah/app/MainActivity;->webView:Landroid/webkit/WebView;

    invoke-virtual {v0}, Landroid/webkit/WebView;->getSettings()Landroid/webkit/WebSettings;

    move-result-object v0

    .line 60
    const/4 v1, 0x1

    invoke-virtual {v0, v1}, Landroid/webkit/WebSettings;->setJavaScriptEnabled(Z)V

    .line 61
    invoke-virtual {v0, v1}, Landroid/webkit/WebSettings;->setDomStorageEnabled(Z)V

    .line 62
    invoke-virtual {v0, v1}, Landroid/webkit/WebSettings;->setDatabaseEnabled(Z)V

    .line 63
    invoke-virtual {v0, v1}, Landroid/webkit/WebSettings;->setAllowFileAccess(Z)V

    .line 64
    invoke-virtual {v0, v1}, Landroid/webkit/WebSettings;->setAllowContentAccess(Z)V

    .line 65
    invoke-virtual {v0, v1}, Landroid/webkit/WebSettings;->setLoadsImagesAutomatically(Z)V

    .line 66
    invoke-virtual {v0, v1}, Landroid/webkit/WebSettings;->setUseWideViewPort(Z)V

    .line 67
    invoke-virtual {v0, v1}, Landroid/webkit/WebSettings;->setLoadWithOverviewMode(Z)V

    .line 68
    const/4 v3, 0x0

    invoke-virtual {v0, v3}, Landroid/webkit/WebSettings;->setSupportZoom(Z)V

    .line 69
    invoke-virtual {v0, v3}, Landroid/webkit/WebSettings;->setBuiltInZoomControls(Z)V

    .line 70
    invoke-virtual {v0, v3}, Landroid/webkit/WebSettings;->setMediaPlaybackRequiresUserGesture(Z)V

    .line 71
    invoke-virtual {v0, v2}, Landroid/webkit/WebSettings;->setCacheMode(I)V

    .line 72
    invoke-virtual {v0, v1}, Landroid/webkit/WebSettings;->setJavaScriptCanOpenWindowsAutomatically(Z)V

    .line 73
    invoke-virtual {v0, v1}, Landroid/webkit/WebSettings;->setGeolocationEnabled(Z)V

    .line 74
    const/16 v2, 0x64

    invoke-virtual {v0, v2}, Landroid/webkit/WebSettings;->setTextZoom(I)V

    .line 75
    nop

    .line 76
    invoke-virtual {v0, v1}, Landroid/webkit/WebSettings;->setAllowFileAccessFromFileURLs(Z)V

    .line 77
    invoke-virtual {v0, v1}, Landroid/webkit/WebSettings;->setAllowUniversalAccessFromFileURLs(Z)V

    .line 79
    nop

    .line 80
    invoke-virtual {v0, v3}, Landroid/webkit/WebSettings;->setMixedContentMode(I)V

    .line 83
    new-instance v0, Lcom/waislamah/app/MainActivity$Bridge;

    invoke-direct {v0, p0}, Lcom/waislamah/app/MainActivity$Bridge;-><init>(Lcom/waislamah/app/MainActivity;)V

    .line 84
    iget-object v1, p0, Lcom/waislamah/app/MainActivity;->webView:Landroid/webkit/WebView;

    const-string v2, "AndroidBridge"

    invoke-virtual {v1, v0, v2}, Landroid/webkit/WebView;->addJavascriptInterface(Ljava/lang/Object;Ljava/lang/String;)V

    .line 85
    iget-object v1, p0, Lcom/waislamah/app/MainActivity;->webView:Landroid/webkit/WebView;

    const-string v2, "Android"

    invoke-virtual {v1, v0, v2}, Landroid/webkit/WebView;->addJavascriptInterface(Ljava/lang/Object;Ljava/lang/String;)V

    .line 86
    iget-object v0, p0, Lcom/waislamah/app/MainActivity;->webView:Landroid/webkit/WebView;

    invoke-static {v0}, Lcom/waislamah/app/PlaybackService;->bind(Landroid/webkit/WebView;)V

    .line 88
    iget-object v0, p0, Lcom/waislamah/app/MainActivity;->webView:Landroid/webkit/WebView;

    new-instance v1, Lcom/waislamah/app/MainActivity$1;

    invoke-direct {v1, p0}, Lcom/waislamah/app/MainActivity$1;-><init>(Lcom/waislamah/app/MainActivity;)V

    invoke-virtual {v0, v1}, Landroid/webkit/WebView;->setWebChromeClient(Landroid/webkit/WebChromeClient;)V

    .line 103
    iget-object v0, p0, Lcom/waislamah/app/MainActivity;->webView:Landroid/webkit/WebView;

    new-instance v1, Lcom/waislamah/app/MainActivity$2;

    invoke-direct {v1, p0}, Lcom/waislamah/app/MainActivity$2;-><init>(Lcom/waislamah/app/MainActivity;)V

    invoke-virtual {v0, v1}, Landroid/webkit/WebView;->setWebViewClient(Landroid/webkit/WebViewClient;)V

    .line 158
    iget-object v0, p0, Lcom/waislamah/app/MainActivity;->webView:Landroid/webkit/WebView;

    invoke-virtual {p0, v0}, Lcom/waislamah/app/MainActivity;->setContentView(Landroid/view/View;)V

    .line 159
    if-eqz p1, :cond_0

    .line 160
    iget-object v0, p0, Lcom/waislamah/app/MainActivity;->webView:Landroid/webkit/WebView;

    invoke-virtual {v0, p1}, Landroid/webkit/WebView;->restoreState(Landroid/os/Bundle;)Landroid/webkit/WebBackForwardList;

    goto :goto_0

    .line 162
    :cond_0
    iget-object p1, p0, Lcom/waislamah/app/MainActivity;->webView:Landroid/webkit/WebView;

    const-string v0, "https://waslamah.local/www/index.html"

    invoke-virtual {p1, v0}, Landroid/webkit/WebView;->loadUrl(Ljava/lang/String;)V

    .line 165
    :goto_0
    invoke-virtual {p0}, Lcom/waislamah/app/MainActivity;->getIntent()Landroid/content/Intent;

    move-result-object p1

    if-nez p1, :cond_1

    const/4 p1, 0x0

    goto :goto_1

    :cond_1
    invoke-virtual {p0}, Lcom/waislamah/app/MainActivity;->getIntent()Landroid/content/Intent;

    move-result-object p1

    const-string v0, "route"

    invoke-virtual {p1, v0}, Landroid/content/Intent;->getStringExtra(Ljava/lang/String;)Ljava/lang/String;

    move-result-object p1

    :goto_1
    iput-object p1, p0, Lcom/waislamah/app/MainActivity;->pendingRoute:Ljava/lang/String;

    .line 166
    invoke-direct {p0}, Lcom/waislamah/app/MainActivity;->askForPermissions()V

    .line 167
    return-void
.end method

.method protected onDestroy()V
    .locals 2

    .line 508
    invoke-virtual {p0}, Lcom/waislamah/app/MainActivity;->isFinishing()Z

    move-result v0

    if-eqz v0, :cond_0

    .line 510
    :try_start_0
    new-instance v0, Landroid/content/Intent;

    const-class v1, Lcom/waislamah/app/PlaybackService;

    invoke-direct {v0, p0, v1}, Landroid/content/Intent;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    const-string v1, "com.waislamah.app.PLAYBACK_STOP"

    invoke-virtual {v0, v1}, Landroid/content/Intent;->setAction(Ljava/lang/String;)Landroid/content/Intent;

    move-result-object v0

    invoke-virtual {p0, v0}, Lcom/waislamah/app/MainActivity;->startService(Landroid/content/Intent;)Landroid/content/ComponentName;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 512
    goto :goto_0

    .line 511
    :catch_0
    move-exception v0

    .line 514
    :cond_0
    :goto_0
    iget-object v0, p0, Lcom/waislamah/app/MainActivity;->webView:Landroid/webkit/WebView;

    if-eqz v0, :cond_1

    .line 515
    const/4 v1, 0x0

    invoke-virtual {v0, v1}, Landroid/webkit/WebView;->setWebChromeClient(Landroid/webkit/WebChromeClient;)V

    .line 516
    iget-object v0, p0, Lcom/waislamah/app/MainActivity;->webView:Landroid/webkit/WebView;

    invoke-virtual {v0}, Landroid/webkit/WebView;->destroy()V

    .line 517
    iput-object v1, p0, Lcom/waislamah/app/MainActivity;->webView:Landroid/webkit/WebView;

    .line 519
    :cond_1
    invoke-super {p0}, Landroid/app/Activity;->onDestroy()V

    .line 520
    return-void
.end method

.method protected onNewIntent(Landroid/content/Intent;)V
    .locals 1

    .line 189
    invoke-super {p0, p1}, Landroid/app/Activity;->onNewIntent(Landroid/content/Intent;)V

    .line 190
    invoke-virtual {p0, p1}, Lcom/waislamah/app/MainActivity;->setIntent(Landroid/content/Intent;)V

    .line 191
    if-nez p1, :cond_0

    const/4 p1, 0x0

    goto :goto_0

    :cond_0
    const-string v0, "route"

    invoke-virtual {p1, v0}, Landroid/content/Intent;->getStringExtra(Ljava/lang/String;)Ljava/lang/String;

    move-result-object p1

    .line 192
    :goto_0
    if-eqz p1, :cond_1

    invoke-virtual {p1}, Ljava/lang/String;->length()I

    move-result v0

    if-lez v0, :cond_1

    invoke-direct {p0, p1}, Lcom/waislamah/app/MainActivity;->openRoute(Ljava/lang/String;)V

    .line 193
    :cond_1
    return-void
.end method

.method public onRequestPermissionsResult(I[Ljava/lang/String;[I)V
    .locals 1

    .line 304
    invoke-super {p0, p1, p2, p3}, Landroid/app/Activity;->onRequestPermissionsResult(I[Ljava/lang/String;[I)V

    .line 305
    const/16 p2, 0xb

    if-ne p1, p2, :cond_0

    .line 306
    iget-object p1, p0, Lcom/waislamah/app/MainActivity;->geoCallback:Landroid/webkit/GeolocationPermissions$Callback;

    if-eqz p1, :cond_1

    .line 307
    iget-object p2, p0, Lcom/waislamah/app/MainActivity;->geoOrigin:Ljava/lang/String;

    invoke-direct {p0}, Lcom/waislamah/app/MainActivity;->hasLocation()Z

    move-result p3

    const/4 v0, 0x0

    invoke-interface {p1, p2, p3, v0}, Landroid/webkit/GeolocationPermissions$Callback;->invoke(Ljava/lang/String;ZZ)V

    .line 308
    const/4 p1, 0x0

    iput-object p1, p0, Lcom/waislamah/app/MainActivity;->geoCallback:Landroid/webkit/GeolocationPermissions$Callback;

    .line 309
    iput-object p1, p0, Lcom/waislamah/app/MainActivity;->geoOrigin:Ljava/lang/String;

    goto :goto_0

    .line 311
    :cond_0
    const/16 p2, 0xa

    if-ne p1, p2, :cond_1

    .line 312
    invoke-direct {p0}, Lcom/waislamah/app/MainActivity;->askForExactAlarms()V

    .line 314
    :try_start_0
    invoke-static {p0}, Lcom/waislamah/app/PrayerScheduler;->reschedule(Landroid/content/Context;)I

    .line 315
    invoke-static {p0}, Lcom/waislamah/app/Reminders;->scheduleAll(Landroid/content/Context;)I
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 318
    goto :goto_0

    .line 316
    :catch_0
    move-exception p1

    .line 317
    const-string p2, "Waislamah"

    const-string p3, "schedule after permissions failed"

    invoke-static {p2, p3, p1}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 320
    :cond_1
    :goto_0
    return-void
.end method

.method protected onResume()V
    .locals 2

    .line 171
    invoke-super {p0}, Landroid/app/Activity;->onResume()V

    invoke-static {p0}, Lcom/waislamah/app/Bg;->maybeAsk(Landroid/app/Activity;)V

    .line 174
    iget-object v0, p0, Lcom/waislamah/app/MainActivity;->webView:Landroid/webkit/WebView;

    if-eqz v0, :cond_0

    .line 175
    new-instance v1, Lcom/waislamah/app/MainActivity$3;

    invoke-direct {v1, p0}, Lcom/waislamah/app/MainActivity$3;-><init>(Lcom/waislamah/app/MainActivity;)V

    invoke-virtual {v0, v1}, Landroid/webkit/WebView;->post(Ljava/lang/Runnable;)Z

    .line 185
    :cond_0
    return-void
.end method

.method protected onSaveInstanceState(Landroid/os/Bundle;)V
    .locals 1

    .line 473
    invoke-super {p0, p1}, Landroid/app/Activity;->onSaveInstanceState(Landroid/os/Bundle;)V

    .line 474
    iget-object v0, p0, Lcom/waislamah/app/MainActivity;->webView:Landroid/webkit/WebView;

    if-eqz v0, :cond_0

    invoke-virtual {v0, p1}, Landroid/webkit/WebView;->saveState(Landroid/os/Bundle;)Landroid/webkit/WebBackForwardList;

    .line 475
    :cond_0
    return-void
.end method
