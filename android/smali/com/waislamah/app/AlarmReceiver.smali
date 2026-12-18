.class public Lcom/waislamah/app/AlarmReceiver;
.super Landroid/content/BroadcastReceiver;
.source "AlarmReceiver.java"


# direct methods
.method public constructor <init>()V
    .locals 0

    .line 16
    invoke-direct {p0}, Landroid/content/BroadcastReceiver;-><init>()V

    return-void
.end method

.method static minutesWord(I)Ljava/lang/String;
    .locals 1

    .line 18
    const/4 v0, 0x5

    if-ne p0, v0, :cond_0

    .line 19
    const-string p0, "\u0665 \u062f\u0642\u0627\u064a\u0642"

    return-object p0

    .line 21
    :cond_0
    const/16 v0, 0xa

    if-ne p0, v0, :cond_1

    .line 22
    const-string p0, "\u0661\u0660 \u062f\u0642\u0627\u064a\u0642"

    return-object p0

    .line 24
    :cond_1
    const/16 v0, 0xf

    if-ne p0, v0, :cond_2

    .line 25
    const-string p0, "\u0661\u0665 \u062f\u0642\u064a\u0642\u0629"

    return-object p0

    .line 27
    :cond_2
    const/16 v0, 0x14

    if-ne p0, v0, :cond_3

    .line 28
    const-string p0, "\u0662\u0660 \u062f\u0642\u064a\u0642\u0629"

    return-object p0

    .line 30
    :cond_3
    const/16 v0, 0x1e

    if-ne p0, v0, :cond_4

    .line 31
    const-string p0, "\u0646\u0635 \u0633\u0627\u0639\u0629"

    return-object p0

    .line 33
    :cond_4
    new-instance v0, Ljava/lang/StringBuilder;

    invoke-direct {v0}, Ljava/lang/StringBuilder;-><init>()V

    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    move-result-object p0

    const-string v0, " \u062f\u0642\u064a\u0642\u0629"

    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object p0

    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object p0

    return-object p0
.end method


# virtual methods
.method public onReceive(Landroid/content/Context;Landroid/content/Intent;)V
    .locals 11

    .line 38
    const/4 v0, 0x0

    if-nez p2, :cond_0

    move-object v1, v0

    goto :goto_0

    :cond_0
    invoke-virtual {p2}, Landroid/content/Intent;->getAction()Ljava/lang/String;

    move-result-object v1

    .line 39
    :goto_0
    const-string v2, "com.waislamah.app.PRAYER_REFRESH"

    invoke-virtual {v2, v1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v1

    const-string v2, "Waislamah"

    if-eqz v1, :cond_1

    .line 40
    const-string p2, "daily refresh"

    invoke-static {v2, p2}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 42
    :try_start_0
    invoke-static {p1}, Lcom/waislamah/app/PrayerScheduler;->scheduleAll(Landroid/content/Context;)I
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 45
    goto :goto_1

    .line 43
    :catch_0
    move-exception p2

    .line 44
    const-string v0, "refresh schedule failed"

    invoke-static {v2, v0, p2}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 47
    :goto_1
    :try_start_1
    invoke-static {p1}, Lcom/waislamah/app/Reminders;->scheduleAll(Landroid/content/Context;)I
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_1

    .line 50
    goto :goto_2

    .line 48
    :catch_1
    move-exception p1

    .line 49
    const-string p2, "refresh reminders failed"

    invoke-static {v2, p2, p1}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 51
    :goto_2
    return-void

    .line 54
    :cond_1
    const-string v1, "label"

    if-nez p2, :cond_2

    move-object v3, v0

    goto :goto_3

    :cond_2
    invoke-virtual {p2, v1}, Landroid/content/Intent;->getStringExtra(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v3

    .line 55
    :goto_3
    const-string v4, "time"

    if-nez p2, :cond_3

    move-object v5, v0

    goto :goto_4

    :cond_3
    invoke-virtual {p2, v4}, Landroid/content/Intent;->getStringExtra(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v5

    .line 56
    :goto_4
    if-nez v3, :cond_4

    .line 57
    const-string v3, "\u0627\u0644\u0635\u0644\u0627\u0629"

    .line 59
    :cond_4
    const-string v6, "sound"

    if-nez p2, :cond_5

    move-object v7, v0

    goto :goto_5

    :cond_5
    invoke-virtual {p2, v6}, Landroid/content/Intent;->getStringExtra(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v7

    .line 60
    :goto_5
    if-nez v7, :cond_6

    .line 61
    const-string v7, "full"

    .line 63
    :cond_6
    const/4 v8, 0x0

    if-nez p2, :cond_7

    move p2, v8

    goto :goto_6

    :cond_7
    const-string v9, "prealert"

    invoke-virtual {p2, v9, v8}, Landroid/content/Intent;->getIntExtra(Ljava/lang/String;I)I

    move-result p2

    .line 64
    :goto_6
    if-lez p2, :cond_a

    .line 65
    new-instance v0, Ljava/lang/StringBuilder;

    invoke-direct {v0}, Ljava/lang/StringBuilder;-><init>()V

    const-string v1, "prealert "

    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object v0

    invoke-virtual {v0, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object v0

    const-string v1, " in "

    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object v0

    invoke-virtual {v0, p2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    move-result-object v0

    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v0

    invoke-static {v2, v0}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 67
    if-eqz v5, :cond_9

    :try_start_2
    invoke-virtual {v5}, Ljava/lang/String;->length()I

    move-result v0

    if-nez v0, :cond_8

    goto :goto_7

    :cond_8
    new-instance v0, Ljava/lang/StringBuilder;

    invoke-direct {v0}, Ljava/lang/StringBuilder;-><init>()V

    const-string v1, "\u0648\u0642\u062a \u0627\u0644\u0623\u0630\u0627\u0646 "

    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object v0

    invoke-virtual {v0, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object v0

    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v0

    goto :goto_8

    :cond_9
    :goto_7
    const-string v0, "\u0627\u0633\u062a\u0639\u062f \u0644\u0644\u0635\u0644\u0627\u0629"

    .line 68
    :goto_8
    invoke-static {p2}, Lcom/waislamah/app/AlarmReceiver;->minutesWord(I)Ljava/lang/String;

    move-result-object p2

    new-instance v1, Ljava/lang/StringBuilder;

    invoke-direct {v1}, Ljava/lang/StringBuilder;-><init>()V

    const-string v4, "\u0628\u0627\u0642\u064a "

    invoke-virtual {v1, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object v1

    invoke-virtual {v1, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object p2

    const-string v1, " \u0639\u0644\u0649 "

    invoke-virtual {p2, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object p2

    invoke-virtual {p2, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object p2

    invoke-virtual {p2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object p2

    const-string v1, "#/prayers"

    invoke-static {p1, p2, v0, v1, v8}, Lcom/waislamah/app/Notifications;->postReminder(Landroid/content/Context;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Z)V
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_2

    .line 71
    goto :goto_9

    .line 69
    :catch_2
    move-exception p1

    .line 70
    const-string p2, "prealert notification failed"

    invoke-static {v2, p2, p1}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 72
    :goto_9
    return-void

    .line 74
    :cond_a
    new-instance p2, Ljava/lang/StringBuilder;

    invoke-direct {p2}, Ljava/lang/StringBuilder;-><init>()V

    const-string v9, "alarm "

    invoke-virtual {p2, v9}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object p2

    invoke-virtual {p2, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object p2

    const-string v9, " "

    invoke-virtual {p2, v9}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object p2

    invoke-virtual {p2, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object p2

    const-string v9, " sound="

    invoke-virtual {p2, v9}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object p2

    invoke-virtual {p2, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object p2

    invoke-virtual {p2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object p2

    invoke-static {v2, p2}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 76
    nop

    .line 78
    const/4 p2, 0x1

    :try_start_3
    const-string v9, "power"

    invoke-virtual {p1, v9}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    move-result-object v9

    check-cast v9, Landroid/os/PowerManager;

    .line 79
    if-eqz v9, :cond_b

    .line 80
    const-string v10, "waislamah:alarm"

    invoke-virtual {v9, p2, v10}, Landroid/os/PowerManager;->newWakeLock(ILjava/lang/String;)Landroid/os/PowerManager$WakeLock;

    move-result-object v0

    .line 81
    const-wide/16 v9, 0x4e20

    invoke-virtual {v0, v9, v10}, Landroid/os/PowerManager$WakeLock;->acquire(J)V
    :try_end_3
    .catch Ljava/lang/Exception; {:try_start_3 .. :try_end_3} :catch_3

    .line 85
    :cond_b
    goto :goto_a

    .line 83
    :catch_3
    move-exception v9

    .line 84
    const-string v10, "wake lock failed"

    invoke-static {v2, v10, v9}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 87
    :goto_a
    invoke-static {p1}, Lcom/waislamah/app/Notifications;->ensure(Landroid/content/Context;)V

    .line 88
    const-string v9, "none"

    invoke-virtual {v9, v7}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    move-result v9

    if-eqz v9, :cond_c

    .line 90
    :try_start_4
    invoke-static {p1, v3, v5}, Lcom/waislamah/app/Notifications;->postQuiet(Landroid/content/Context;Ljava/lang/String;Ljava/lang/String;)V
    :try_end_4
    .catch Ljava/lang/Exception; {:try_start_4 .. :try_end_4} :catch_4

    .line 93
    :goto_b
    goto :goto_e

    .line 91
    :catch_4
    move-exception p2

    .line 92
    const-string v1, "quiet notification failed"

    invoke-static {v2, v1, p2}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    goto :goto_b

    .line 95
    :cond_c
    nop

    .line 97
    :try_start_5
    new-instance v9, Landroid/content/Intent;

    const-class v10, Lcom/waislamah/app/AdhanService;

    invoke-direct {v9, p1, v10}, Landroid/content/Intent;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    .line 98
    invoke-virtual {v9, v1, v3}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 99
    invoke-virtual {v9, v4, v5}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 100
    invoke-virtual {v9, v6, v7}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 101
    sget v1, Landroid/os/Build$VERSION;->SDK_INT:I

    const/16 v4, 0x1a

    if-lt v1, v4, :cond_d

    .line 102
    invoke-virtual {p1, v9}, Landroid/content/Context;->startForegroundService(Landroid/content/Intent;)Landroid/content/ComponentName;

    goto :goto_c

    .line 104
    :cond_d
    invoke-virtual {p1, v9}, Landroid/content/Context;->startService(Landroid/content/Intent;)Landroid/content/ComponentName;
    :try_end_5
    .catch Ljava/lang/Exception; {:try_start_5 .. :try_end_5} :catch_5

    .line 106
    :goto_c
    nop

    .line 109
    move v8, p2

    goto :goto_d

    .line 107
    :catch_5
    move-exception p2

    .line 108
    const-string v1, "adhan service failed, falling back to a notification"

    invoke-static {v2, v1, p2}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 110
    :goto_d
    if-nez v8, :cond_e

    .line 111
    invoke-static {p1, v3, v5}, Lcom/waislamah/app/Notifications;->postWithSound(Landroid/content/Context;Ljava/lang/String;Ljava/lang/String;)V

    .line 116
    :cond_e
    :goto_e
    :try_start_6
    invoke-static {p1}, Lcom/waislamah/app/PrayerScheduler;->scheduleAll(Landroid/content/Context;)I
    :try_end_6
    .catch Ljava/lang/Exception; {:try_start_6 .. :try_end_6} :catch_6

    .line 119
    goto :goto_f

    .line 117
    :catch_6
    move-exception p1

    .line 118
    const-string p2, "reschedule failed"

    invoke-static {v2, p2, p1}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 120
    :goto_f
    if-eqz v0, :cond_f

    invoke-virtual {v0}, Landroid/os/PowerManager$WakeLock;->isHeld()Z

    move-result p1

    if-eqz p1, :cond_f

    .line 122
    :try_start_7
    invoke-virtual {v0}, Landroid/os/PowerManager$WakeLock;->release()V
    :try_end_7
    .catch Ljava/lang/Exception; {:try_start_7 .. :try_end_7} :catch_7

    .line 125
    goto :goto_10

    .line 123
    :catch_7
    move-exception p1

    .line 124
    const-string p2, "wake lock release failed"

    invoke-static {v2, p2, p1}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 127
    :cond_f
    :goto_10
    return-void
.end method
