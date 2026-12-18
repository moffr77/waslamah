.class public Lcom/waislamah/app/MainActivity$Bridge;
.super Ljava/lang/Object;
.source "MainActivity.java"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/waislamah/app/MainActivity;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1
    name = "Bridge"
.end annotation


# instance fields
.field final synthetic this$0:Lcom/waislamah/app/MainActivity;


# direct methods
.method public constructor <init>(Lcom/waislamah/app/MainActivity;)V
    .locals 0

    .line 323
    iput-object p1, p0, Lcom/waislamah/app/MainActivity$Bridge;->this$0:Lcom/waislamah/app/MainActivity;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method


# virtual methods
.method public clearLocation()V
    .locals 1
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 436
    iget-object v0, p0, Lcom/waislamah/app/MainActivity$Bridge;->this$0:Lcom/waislamah/app/MainActivity;

    invoke-static {v0}, Lcom/waislamah/app/PrayerScheduler;->clearLocation(Landroid/content/Context;)V

    .line 437
    iget-object v0, p0, Lcom/waislamah/app/MainActivity$Bridge;->this$0:Lcom/waislamah/app/MainActivity;

    invoke-static {v0}, Lcom/waislamah/app/PrayerScheduler;->reschedule(Landroid/content/Context;)I

    .line 438
    return-void
.end method

.method public hasLocation()Z
    .locals 1
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 459
    iget-object v0, p0, Lcom/waislamah/app/MainActivity$Bridge;->this$0:Lcom/waislamah/app/MainActivity;

    invoke-static {v0}, Lcom/waislamah/app/MainActivity;->access$000(Lcom/waislamah/app/MainActivity;)Z

    move-result v0

    return v0
.end method

.method public health()Ljava/lang/String;
    .locals 2
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    iget-object v0, p0, Lcom/waislamah/app/MainActivity$Bridge;->this$0:Lcom/waislamah/app/MainActivity;

    invoke-static {v0}, Lcom/waislamah/app/Health;->json(Landroid/content/Context;)Ljava/lang/String;

    move-result-object v1

    return-object v1
.end method

.method public openSystem(Ljava/lang/String;)V
    .locals 2
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    iget-object v0, p0, Lcom/waislamah/app/MainActivity$Bridge;->this$0:Lcom/waislamah/app/MainActivity;

    invoke-static {v0, p1}, Lcom/waislamah/app/Health;->open(Landroid/content/Context;Ljava/lang/String;)V

    return-void
.end method

.method public playbackProgress(Ljava/lang/String;Ljava/lang/String;Z)V
    .locals 4
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 374
    :try_start_0
    new-instance v0, Landroid/content/Intent;

    iget-object v1, p0, Lcom/waislamah/app/MainActivity$Bridge;->this$0:Lcom/waislamah/app/MainActivity;

    const-class v2, Lcom/waislamah/app/PlaybackService;

    invoke-direct {v0, v1, v2}, Landroid/content/Intent;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    .line 375
    const-string v1, "com.waislamah.app.PLAYBACK_PROGRESS"

    invoke-virtual {v0, v1}, Landroid/content/Intent;->setAction(Ljava/lang/String;)Landroid/content/Intent;

    .line 376
    const-string v1, "position"

    invoke-static {p1}, Lcom/waislamah/app/MainActivity;->parseLong(Ljava/lang/String;)J

    move-result-wide v2

    invoke-virtual {v0, v1, v2, v3}, Landroid/content/Intent;->putExtra(Ljava/lang/String;J)Landroid/content/Intent;

    .line 377
    const-string p1, "duration"

    invoke-static {p2}, Lcom/waislamah/app/MainActivity;->parseLong(Ljava/lang/String;)J

    move-result-wide v1

    invoke-virtual {v0, p1, v1, v2}, Landroid/content/Intent;->putExtra(Ljava/lang/String;J)Landroid/content/Intent;

    .line 378
    const-string p1, "playing"

    invoke-virtual {v0, p1, p3}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Z)Landroid/content/Intent;

    .line 379
    iget-object p1, p0, Lcom/waislamah/app/MainActivity$Bridge;->this$0:Lcom/waislamah/app/MainActivity;

    invoke-virtual {p1, v0}, Lcom/waislamah/app/MainActivity;->startService(Landroid/content/Intent;)Landroid/content/ComponentName;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 382
    goto :goto_0

    .line 380
    :catch_0
    move-exception p1

    .line 381
    const-string p2, "Waislamah"

    const-string p3, "playback progress failed"

    invoke-static {p2, p3, p1}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 383
    :goto_0
    return-void
.end method

.method public playbackStarted(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V
    .locals 3
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 358
    :try_start_0
    new-instance v0, Landroid/content/Intent;

    iget-object v1, p0, Lcom/waislamah/app/MainActivity$Bridge;->this$0:Lcom/waislamah/app/MainActivity;

    const-class v2, Lcom/waislamah/app/PlaybackService;

    invoke-direct {v0, v1, v2}, Landroid/content/Intent;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    .line 359
    const-string v1, "com.waislamah.app.PLAYBACK_START"

    invoke-virtual {v0, v1}, Landroid/content/Intent;->setAction(Ljava/lang/String;)Landroid/content/Intent;

    .line 360
    const-string v1, "title"
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    const-string v2, ""

    if-nez p1, :cond_0

    move-object p1, v2

    :cond_0
    :try_start_1
    invoke-virtual {v0, v1, p1}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 361
    const-string p1, "sub"

    if-nez p2, :cond_1

    move-object p2, v2

    :cond_1
    invoke-virtual {v0, p1, p2}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 362
    const-string p1, "duration"

    invoke-static {p3}, Lcom/waislamah/app/MainActivity;->parseLong(Ljava/lang/String;)J

    move-result-wide p2

    invoke-virtual {v0, p1, p2, p3}, Landroid/content/Intent;->putExtra(Ljava/lang/String;J)Landroid/content/Intent;

    .line 363
    const-string p1, "playing"

    const/4 p2, 0x1

    invoke-virtual {v0, p1, p2}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Z)Landroid/content/Intent;

    .line 364
    sget p1, Landroid/os/Build$VERSION;->SDK_INT:I

    const/16 p2, 0x1a

    if-lt p1, p2, :cond_2

    iget-object p1, p0, Lcom/waislamah/app/MainActivity$Bridge;->this$0:Lcom/waislamah/app/MainActivity;

    invoke-virtual {p1, v0}, Lcom/waislamah/app/MainActivity;->startForegroundService(Landroid/content/Intent;)Landroid/content/ComponentName;

    goto :goto_0

    .line 365
    :cond_2
    iget-object p1, p0, Lcom/waislamah/app/MainActivity$Bridge;->this$0:Lcom/waislamah/app/MainActivity;

    invoke-virtual {p1, v0}, Lcom/waislamah/app/MainActivity;->startService(Landroid/content/Intent;)Landroid/content/ComponentName;
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_0

    .line 368
    :goto_0
    goto :goto_1

    .line 366
    :catch_0
    move-exception p1

    .line 367
    const-string p2, "Waislamah"

    const-string p3, "playback start failed"

    invoke-static {p2, p3, p1}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 369
    :goto_1
    return-void
.end method

.method public playbackStopped()V
    .locals 3
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 388
    :try_start_0
    new-instance v0, Landroid/content/Intent;

    iget-object v1, p0, Lcom/waislamah/app/MainActivity$Bridge;->this$0:Lcom/waislamah/app/MainActivity;

    const-class v2, Lcom/waislamah/app/PlaybackService;

    invoke-direct {v0, v1, v2}, Landroid/content/Intent;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    .line 389
    const-string v1, "com.waislamah.app.PLAYBACK_STOP"

    invoke-virtual {v0, v1}, Landroid/content/Intent;->setAction(Ljava/lang/String;)Landroid/content/Intent;

    .line 390
    iget-object v1, p0, Lcom/waislamah/app/MainActivity$Bridge;->this$0:Lcom/waislamah/app/MainActivity;

    invoke-virtual {v1, v0}, Lcom/waislamah/app/MainActivity;->startService(Landroid/content/Intent;)Landroid/content/ComponentName;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 393
    goto :goto_0

    .line 391
    :catch_0
    move-exception v0

    .line 392
    const-string v1, "Waislamah"

    const-string v2, "playback stop failed"

    invoke-static {v1, v2, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 394
    :goto_0
    return-void
.end method

.method public setConfig(Ljava/lang/String;)V
    .locals 17
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 328
    move-object/from16 v1, p0

    const-string v0, "/"

    const-string v2, "lng"

    const-string v3, "lat"

    const-string v4, "Waislamah"

    :try_start_0
    new-instance v5, Lorg/json/JSONObject;

    move-object/from16 v6, p1

    invoke-direct {v5, v6}, Lorg/json/JSONObject;-><init>(Ljava/lang/String;)V

    .line 329
    const-string v6, "city"

    const-string v7, "matareya"

    invoke-virtual {v5, v6, v7}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object v6

    .line 330
    const-string v7, "method"

    const-string v8, "egypt"

    invoke-virtual {v5, v7, v8}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object v7

    .line 331
    const-string v8, "asr"

    const-string v9, "standard"

    invoke-virtual {v5, v8, v9}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object v8

    .line 332
    const-string v9, "reminders"

    invoke-virtual {v5, v9}, Lorg/json/JSONObject;->optJSONObject(Ljava/lang/String;)Lorg/json/JSONObject;

    move-result-object v9

    .line 333
    new-instance v10, Ljava/lang/StringBuilder;

    invoke-direct {v10}, Ljava/lang/StringBuilder;-><init>()V

    .line 334
    sget-object v11, Lcom/waislamah/app/PrayerScheduler;->KEYS:[Ljava/lang/String;

    array-length v12, v11

    const/4 v14, 0x0

    :goto_0
    if-ge v14, v12, :cond_4

    aget-object v15, v11, v14

    .line 335
    const/4 v13, 0x1

    if-eqz v9, :cond_1

    invoke-virtual {v9, v15, v13}, Lorg/json/JSONObject;->optBoolean(Ljava/lang/String;Z)Z

    move-result v16

    if-eqz v16, :cond_0

    goto :goto_1

    :cond_0
    const/4 v13, 0x0

    .line 336
    :cond_1
    :goto_1
    if-eqz v13, :cond_3

    .line 337
    invoke-virtual {v10}, Ljava/lang/StringBuilder;->length()I

    move-result v13

    if-lez v13, :cond_2

    const/16 v13, 0x2c

    invoke-virtual {v10, v13}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 338
    :cond_2
    invoke-virtual {v10, v15}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 334
    :cond_3
    add-int/lit8 v14, v14, 0x1

    goto :goto_0

    .line 341
    :cond_4
    iget-object v9, v1, Lcom/waislamah/app/MainActivity$Bridge;->this$0:Lcom/waislamah/app/MainActivity;

    invoke-virtual {v10}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v10

    invoke-static {v9, v6, v7, v8, v10}, Lcom/waislamah/app/PrayerScheduler;->saveConfig(Landroid/content/Context;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 342
    invoke-virtual {v5, v3}, Lorg/json/JSONObject;->has(Ljava/lang/String;)Z

    move-result v9

    if-eqz v9, :cond_5

    invoke-virtual {v5, v2}, Lorg/json/JSONObject;->has(Ljava/lang/String;)Z

    move-result v9

    if-eqz v9, :cond_5

    .line 343
    const-wide/high16 v9, 0x7ff8000000000000L    # Double.NaN

    invoke-virtual {v5, v3, v9, v10}, Lorg/json/JSONObject;->optDouble(Ljava/lang/String;D)D

    move-result-wide v11

    invoke-virtual {v5, v2, v9, v10}, Lorg/json/JSONObject;->optDouble(Ljava/lang/String;D)D

    move-result-wide v2

    .line 344
    invoke-static {v11, v12}, Ljava/lang/Double;->isNaN(D)Z

    move-result v5

    if-nez v5, :cond_5

    invoke-static {v2, v3}, Ljava/lang/Double;->isNaN(D)Z

    move-result v5

    if-nez v5, :cond_5

    const-wide v9, -0x3fa9800000000000L    # -90.0

    cmpl-double v5, v11, v9

    if-ltz v5, :cond_5

    const-wide v9, 0x4056800000000000L    # 90.0

    cmpg-double v5, v11, v9

    if-gtz v5, :cond_5

    const-wide v9, -0x3f99800000000000L    # -180.0

    cmpl-double v5, v2, v9

    if-ltz v5, :cond_5

    const-wide v9, 0x4066800000000000L    # 180.0

    cmpg-double v5, v2, v9

    if-gtz v5, :cond_5

    .line 345
    iget-object v5, v1, Lcom/waislamah/app/MainActivity$Bridge;->this$0:Lcom/waislamah/app/MainActivity;

    invoke-static {v5, v11, v12, v2, v3}, Lcom/waislamah/app/PrayerScheduler;->saveLocation(Landroid/content/Context;DD)V

    .line 348
    :cond_5
    iget-object v2, v1, Lcom/waislamah/app/MainActivity$Bridge;->this$0:Lcom/waislamah/app/MainActivity;

    invoke-static {v2}, Lcom/waislamah/app/PrayerScheduler;->scheduleAll(Landroid/content/Context;)I

    move-result v2

    .line 349
    new-instance v3, Ljava/lang/StringBuilder;

    invoke-direct {v3}, Ljava/lang/StringBuilder;-><init>()V

    const-string v5, "web config "

    invoke-virtual {v3, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object v3

    invoke-virtual {v3, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object v3

    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object v3

    invoke-virtual {v3, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object v3

    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object v0

    invoke-virtual {v0, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object v0

    const-string v3, " -> "

    invoke-virtual {v0, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object v0

    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    move-result-object v0

    const-string v2, " alarms"

    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object v0

    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v0

    invoke-static {v4, v0}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 352
    goto :goto_2

    .line 350
    :catch_0
    move-exception v0

    .line 351
    const-string v2, "bad config from web"

    invoke-static {v4, v2, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 353
    :goto_2
    return-void
.end method

.method public setLocation(DD)V
    .locals 2
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 399
    const-wide v0, -0x3fa9800000000000L    # -90.0

    cmpg-double v0, p1, v0

    if-ltz v0, :cond_1

    const-wide v0, 0x4056800000000000L    # 90.0

    cmpl-double v0, p1, v0

    if-gtz v0, :cond_1

    const-wide v0, -0x3f99800000000000L    # -180.0

    cmpg-double v0, p3, v0

    if-ltz v0, :cond_1

    const-wide v0, 0x4066800000000000L    # 180.0

    cmpl-double v0, p3, v0

    if-lez v0, :cond_0

    goto :goto_0

    .line 400
    :cond_0
    iget-object v0, p0, Lcom/waislamah/app/MainActivity$Bridge;->this$0:Lcom/waislamah/app/MainActivity;

    invoke-static {v0, p1, p2, p3, p4}, Lcom/waislamah/app/PrayerScheduler;->saveLocation(Landroid/content/Context;DD)V

    .line 401
    iget-object v0, p0, Lcom/waislamah/app/MainActivity$Bridge;->this$0:Lcom/waislamah/app/MainActivity;

    invoke-static {v0}, Lcom/waislamah/app/PrayerScheduler;->reschedule(Landroid/content/Context;)I

    .line 402
    new-instance v0, Ljava/lang/StringBuilder;

    invoke-direct {v0}, Ljava/lang/StringBuilder;-><init>()V

    const-string v1, "location from web: "

    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object v0

    invoke-virtual {v0, p1, p2}, Ljava/lang/StringBuilder;->append(D)Ljava/lang/StringBuilder;

    move-result-object p1

    const-string p2, ","

    invoke-virtual {p1, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object p1

    invoke-virtual {p1, p3, p4}, Ljava/lang/StringBuilder;->append(D)Ljava/lang/StringBuilder;

    move-result-object p1

    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object p1

    const-string p2, "Waislamah"

    invoke-static {p2, p1}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 403
    return-void

    .line 399
    :cond_1
    :goto_0
    return-void
.end method

.method public setPrayerSchedule(Ljava/lang/String;)V
    .locals 2
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 408
    iget-object v0, p0, Lcom/waislamah/app/MainActivity$Bridge;->this$0:Lcom/waislamah/app/MainActivity;

    invoke-static {v0, p1}, Lcom/waislamah/app/PrayerScheduler;->scheduleFromApp(Landroid/content/Context;Ljava/lang/String;)I

    move-result p1

    .line 409
    new-instance v0, Ljava/lang/StringBuilder;

    invoke-direct {v0}, Ljava/lang/StringBuilder;-><init>()V

    const-string v1, "schedule from web -> "

    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object v0

    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    move-result-object v0

    const-string v1, " alarms"

    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object v0

    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v0

    const-string v1, "Waislamah"

    invoke-static {v1, v0}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 410
    if-lez p1, :cond_0

    iget-object p1, p0, Lcom/waislamah/app/MainActivity$Bridge;->this$0:Lcom/waislamah/app/MainActivity;

    new-instance v0, Lcom/waislamah/app/MainActivity$Bridge$1;

    invoke-direct {v0, p0}, Lcom/waislamah/app/MainActivity$Bridge$1;-><init>(Lcom/waislamah/app/MainActivity$Bridge;)V

    invoke-virtual {p1, v0}, Lcom/waislamah/app/MainActivity;->runOnUiThread(Ljava/lang/Runnable;)V

    .line 415
    :cond_0
    return-void
.end method

.method public setPrayerTimes(Ljava/lang/String;)V
    .locals 0
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 419
    invoke-virtual {p0, p1}, Lcom/waislamah/app/MainActivity$Bridge;->setPrayerSchedule(Ljava/lang/String;)V

    .line 420
    return-void
.end method

.method public setReminders(Ljava/lang/String;)V
    .locals 2
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 425
    iget-object v0, p0, Lcom/waislamah/app/MainActivity$Bridge;->this$0:Lcom/waislamah/app/MainActivity;

    invoke-static {v0, p1}, Lcom/waislamah/app/Reminders;->scheduleFromApp(Landroid/content/Context;Ljava/lang/String;)I

    move-result p1

    .line 426
    new-instance v0, Ljava/lang/StringBuilder;

    invoke-direct {v0}, Ljava/lang/StringBuilder;-><init>()V

    const-string v1, "reminders from web -> "

    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object v0

    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    move-result-object v0

    const-string v1, " alarms"

    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object v0

    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v0

    const-string v1, "Waislamah"

    invoke-static {v1, v0}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 427
    if-lez p1, :cond_0

    iget-object p1, p0, Lcom/waislamah/app/MainActivity$Bridge;->this$0:Lcom/waislamah/app/MainActivity;

    new-instance v0, Lcom/waislamah/app/MainActivity$Bridge$2;

    invoke-direct {v0, p0}, Lcom/waislamah/app/MainActivity$Bridge$2;-><init>(Lcom/waislamah/app/MainActivity$Bridge;)V

    invoke-virtual {p1, v0}, Lcom/waislamah/app/MainActivity;->runOnUiThread(Ljava/lang/Runnable;)V

    .line 432
    :cond_0
    return-void
.end method

.method public status()Ljava/lang/String;
    .locals 8
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 442
    const-string v0, "city"

    const-string v1, "scheduled"

    iget-object v2, p0, Lcom/waislamah/app/MainActivity$Bridge;->this$0:Lcom/waislamah/app/MainActivity;

    const-string v3, "waislamah"

    const/4 v4, 0x0

    invoke-virtual {v2, v3, v4}, Lcom/waislamah/app/MainActivity;->getSharedPreferences(Ljava/lang/String;I)Landroid/content/SharedPreferences;

    move-result-object v2

    .line 444
    :try_start_0
    new-instance v3, Lorg/json/JSONObject;

    invoke-direct {v3}, Lorg/json/JSONObject;-><init>()V

    .line 445
    invoke-interface {v2, v1, v4}, Landroid/content/SharedPreferences;->getInt(Ljava/lang/String;I)I

    move-result v5

    invoke-virtual {v3, v1, v5}, Lorg/json/JSONObject;->put(Ljava/lang/String;I)Lorg/json/JSONObject;

    .line 446
    const-string v1, "nextAt"

    const-string v5, "next_at"

    const-wide/16 v6, 0x0

    invoke-interface {v2, v5, v6, v7}, Landroid/content/SharedPreferences;->getLong(Ljava/lang/String;J)J

    move-result-wide v5

    invoke-virtual {v3, v1, v5, v6}, Lorg/json/JSONObject;->put(Ljava/lang/String;J)Lorg/json/JSONObject;

    .line 447
    const-string v1, "nextLabel"

    const-string v5, "next_label"

    const-string v6, ""

    invoke-interface {v2, v5, v6}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object v5

    invoke-virtual {v3, v1, v5}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 448
    const-string v1, "location"

    invoke-virtual {p0}, Lcom/waislamah/app/MainActivity$Bridge;->hasLocation()Z

    move-result v5

    invoke-virtual {v3, v1, v5}, Lorg/json/JSONObject;->put(Ljava/lang/String;Z)Lorg/json/JSONObject;

    .line 449
    const-string v1, "matareya"

    invoke-interface {v2, v0, v1}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object v1

    invoke-virtual {v3, v0, v1}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 450
    const-string v0, "usingGps"

    const-string v1, "using_gps"

    invoke-interface {v2, v1, v4}, Landroid/content/SharedPreferences;->getBoolean(Ljava/lang/String;Z)Z

    move-result v1

    invoke-virtual {v3, v0, v1}, Lorg/json/JSONObject;->put(Ljava/lang/String;Z)Lorg/json/JSONObject;

    .line 451
    invoke-virtual {v3}, Lorg/json/JSONObject;->toString()Ljava/lang/String;

    move-result-object v0
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    return-object v0

    .line 452
    :catch_0
    move-exception v0

    .line 453
    const-string v0, "{}"

    return-object v0
.end method

.method public stopAdhan()V
    .locals 2
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    iget-object v0, p0, Lcom/waislamah/app/MainActivity$Bridge;->this$0:Lcom/waislamah/app/MainActivity;

    invoke-static {v0}, Lcom/waislamah/app/Adhan;->stop(Landroid/content/Context;)V

    return-void
.end method

.method public testAdhan(I)V
    .locals 2
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    iget-object v0, p0, Lcom/waislamah/app/MainActivity$Bridge;->this$0:Lcom/waislamah/app/MainActivity;

    invoke-static {v0, p1}, Lcom/waislamah/app/Adhan;->test(Landroid/content/Context;I)V

    return-void
.end method
