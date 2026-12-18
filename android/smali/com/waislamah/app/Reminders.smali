.class public final Lcom/waislamah/app/Reminders;
.super Ljava/lang/Object;
.source "Reminders.java"


# static fields
.field static final ACTION:Ljava/lang/String; = "com.waislamah.app.REMINDER"

.field static final E_BODY:Ljava/lang/String; = "reminder_body"

.field static final E_ID:Ljava/lang/String; = "reminder_id"

.field static final E_ROUTE:Ljava/lang/String; = "reminder_route"

.field static final E_SOUND:Ljava/lang/String; = "reminder_sound"

.field static final E_TITLE:Ljava/lang/String; = "reminder_title"

.field static final K_JSON:Ljava/lang/String; = "reminders_json"

.field static final MAX:I = 0x18

.field static final PREFS:Ljava/lang/String; = "waislamah"


# direct methods
.method private constructor <init>()V
    .locals 0

    .line 37
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method static canExact(Landroid/app/AlarmManager;)Z
    .locals 2

    .line 132
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    const/16 v1, 0x1f

    if-lt v0, v1, :cond_0

    invoke-virtual {p0}, Landroid/app/AlarmManager;->canScheduleExactAlarms()Z

    move-result p0

    return p0

    .line 133
    :cond_0
    const/4 p0, 0x1

    return p0
.end method

.method static cancelAll(Landroid/content/Context;)V
    .locals 4

    .line 137
    const-string v0, "alarm"

    invoke-virtual {p0, v0}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    move-result-object v0

    check-cast v0, Landroid/app/AlarmManager;

    .line 138
    if-nez v0, :cond_0

    return-void

    .line 139
    :cond_0
    const/16 v1, 0x12c

    :goto_0
    const/16 v2, 0x144

    if-ge v1, v2, :cond_2

    .line 140
    new-instance v2, Landroid/content/Intent;

    const-class v3, Lcom/waislamah/app/ReminderReceiver;

    invoke-direct {v2, p0, v3}, Landroid/content/Intent;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    .line 141
    const-string v3, "com.waislamah.app.REMINDER"

    invoke-virtual {v2, v3}, Landroid/content/Intent;->setAction(Ljava/lang/String;)Landroid/content/Intent;

    .line 142
    const/high16 v3, 0x24000000

    invoke-static {p0, v1, v2, v3}, Landroid/app/PendingIntent;->getBroadcast(Landroid/content/Context;ILandroid/content/Intent;I)Landroid/app/PendingIntent;

    move-result-object v2

    .line 144
    if-eqz v2, :cond_1

    .line 145
    invoke-virtual {v0, v2}, Landroid/app/AlarmManager;->cancel(Landroid/app/PendingIntent;)V

    .line 146
    invoke-virtual {v2}, Landroid/app/PendingIntent;->cancel()V

    .line 139
    :cond_1
    add-int/lit8 v1, v1, 0x1

    goto :goto_0

    .line 149
    :cond_2
    return-void
.end method

.method static daysOf(Lorg/json/JSONArray;)[I
    .locals 4

    .line 104
    if-eqz p0, :cond_2

    invoke-virtual {p0}, Lorg/json/JSONArray;->length()I

    move-result v0

    if-nez v0, :cond_0

    goto :goto_1

    .line 105
    :cond_0
    invoke-virtual {p0}, Lorg/json/JSONArray;->length()I

    move-result v0

    new-array v0, v0, [I

    .line 106
    const/4 v1, 0x0

    move v2, v1

    :goto_0
    invoke-virtual {p0}, Lorg/json/JSONArray;->length()I

    move-result v3

    if-ge v2, v3, :cond_1

    invoke-virtual {p0, v2, v1}, Lorg/json/JSONArray;->optInt(II)I

    move-result v3

    aput v3, v0, v2

    add-int/lit8 v2, v2, 0x1

    goto :goto_0

    .line 107
    :cond_1
    return-object v0

    .line 104
    :cond_2
    :goto_1
    const/4 p0, 0x7

    new-array p0, p0, [I

    fill-array-data p0, :array_0

    return-object p0

    :array_0
    .array-data 4
        0x0
        0x1
        0x2
        0x3
        0x4
        0x5
        0x6
    .end array-data
.end method

.method static items(Landroid/content/Context;)Lorg/json/JSONArray;
    .locals 2

    .line 40
    const-string v0, "waislamah"

    const/4 v1, 0x0

    invoke-virtual {p0, v0, v1}, Landroid/content/Context;->getSharedPreferences(Ljava/lang/String;I)Landroid/content/SharedPreferences;

    move-result-object p0

    .line 41
    const-string v0, "reminders_json"

    const/4 v1, 0x0

    invoke-interface {p0, v0, v1}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object p0

    .line 42
    if-nez p0, :cond_0

    new-instance p0, Lorg/json/JSONArray;

    invoke-direct {p0}, Lorg/json/JSONArray;-><init>()V

    return-object p0

    .line 44
    :cond_0
    :try_start_0
    new-instance v0, Lorg/json/JSONObject;

    invoke-direct {v0, p0}, Lorg/json/JSONObject;-><init>(Ljava/lang/String;)V

    .line 45
    const-string p0, "items"

    invoke-virtual {v0, p0}, Lorg/json/JSONObject;->optJSONArray(Ljava/lang/String;)Lorg/json/JSONArray;

    move-result-object p0

    .line 46
    if-nez p0, :cond_1

    new-instance p0, Lorg/json/JSONArray;

    invoke-direct {p0}, Lorg/json/JSONArray;-><init>()V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    :cond_1
    return-object p0

    .line 47
    :catch_0
    move-exception p0

    .line 48
    new-instance p0, Lorg/json/JSONArray;

    invoke-direct {p0}, Lorg/json/JSONArray;-><init>()V

    return-object p0
.end method

.method public static nextOccurrence(II[IJLjava/util/TimeZone;)J
    .locals 9

    .line 112
    invoke-static {p5}, Ljava/util/Calendar;->getInstance(Ljava/util/TimeZone;)Ljava/util/Calendar;

    move-result-object p5

    .line 113
    invoke-virtual {p5, p3, p4}, Ljava/util/Calendar;->setTimeInMillis(J)V

    .line 114
    const/4 v0, 0x0

    move v1, v0

    :goto_0
    const/16 v2, 0x8

    if-gt v1, v2, :cond_5

    .line 115
    invoke-virtual {p5}, Ljava/util/Calendar;->clone()Ljava/lang/Object;

    move-result-object v2

    check-cast v2, Ljava/util/Calendar;

    .line 116
    const/4 v3, 0x6

    invoke-virtual {v2, v3, v1}, Ljava/util/Calendar;->add(II)V

    .line 117
    const/16 v3, 0xb

    invoke-virtual {v2, v3, p0}, Ljava/util/Calendar;->set(II)V

    .line 118
    const/16 v3, 0xc

    invoke-virtual {v2, v3, p1}, Ljava/util/Calendar;->set(II)V

    .line 119
    const/16 v3, 0xd

    invoke-virtual {v2, v3, v0}, Ljava/util/Calendar;->set(II)V

    .line 120
    const/16 v3, 0xe

    invoke-virtual {v2, v3, v0}, Ljava/util/Calendar;->set(II)V

    .line 121
    const/4 v3, 0x7

    invoke-virtual {v2, v3}, Ljava/util/Calendar;->get(I)I

    move-result v3

    const/4 v4, 0x1

    sub-int/2addr v3, v4

    .line 122
    array-length v5, p2

    if-nez v5, :cond_0

    move v5, v4

    goto :goto_1

    :cond_0
    move v5, v0

    .line 123
    :goto_1
    array-length v6, p2

    move v7, v0

    :goto_2
    if-ge v7, v6, :cond_2

    aget v8, p2, v7

    if-ne v8, v3, :cond_1

    goto :goto_3

    :cond_1
    add-int/lit8 v7, v7, 0x1

    goto :goto_2

    :cond_2
    move v4, v5

    .line 124
    :goto_3
    if-nez v4, :cond_3

    goto :goto_4

    .line 125
    :cond_3
    invoke-virtual {v2}, Ljava/util/Calendar;->getTimeInMillis()J

    move-result-wide v2

    .line 126
    const-wide/16 v4, 0x7530

    add-long/2addr v4, p3

    cmp-long v4, v2, v4

    if-lez v4, :cond_4

    return-wide v2

    .line 114
    :cond_4
    :goto_4
    add-int/lit8 v1, v1, 0x1

    goto :goto_0

    .line 128
    :cond_5
    const-wide/16 p0, 0x0

    return-wide p0
.end method

.method public static declared-synchronized scheduleAll(Landroid/content/Context;)I
    .locals 17

    move-object/from16 v1, p0

    const-class v2, Lcom/waislamah/app/Reminders;

    monitor-enter v2

    .line 66
    :try_start_0
    const-string v0, "alarm"

    invoke-virtual {v1, v0}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    move-result-object v0

    move-object v3, v0

    check-cast v3, Landroid/app/AlarmManager;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 67
    const/4 v4, 0x0

    if-nez v3, :cond_0

    monitor-exit v2

    return v4

    .line 68
    :cond_0
    :try_start_1
    invoke-static/range {p0 .. p0}, Lcom/waislamah/app/Reminders;->cancelAll(Landroid/content/Context;)V

    .line 69
    invoke-static/range {p0 .. p0}, Lcom/waislamah/app/Reminders;->items(Landroid/content/Context;)Lorg/json/JSONArray;

    move-result-object v5

    .line 70
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    move-result-wide v12

    .line 71
    nop

    .line 72
    move v14, v4

    move v15, v14

    :goto_0
    invoke-virtual {v5}, Lorg/json/JSONArray;->length()I

    move-result v0

    if-ge v14, v0, :cond_7

    const/16 v0, 0x18

    if-ge v14, v0, :cond_7

    .line 73
    invoke-virtual {v5, v14}, Lorg/json/JSONArray;->optJSONObject(I)Lorg/json/JSONObject;

    move-result-object v0

    .line 74
    if-eqz v0, :cond_6

    const-string v6, "enabled"

    const/4 v11, 0x1

    invoke-virtual {v0, v6, v11}, Lorg/json/JSONObject;->optBoolean(Ljava/lang/String;Z)Z

    move-result v6

    if-nez v6, :cond_1

    move v8, v4

    goto/16 :goto_3

    .line 75
    :cond_1
    const-string v6, "hour"

    const/4 v7, -0x1

    invoke-virtual {v0, v6, v7}, Lorg/json/JSONObject;->optInt(Ljava/lang/String;I)I

    move-result v6

    const-string v7, "minute"

    invoke-virtual {v0, v7, v4}, Lorg/json/JSONObject;->optInt(Ljava/lang/String;I)I

    move-result v7

    .line 76
    if-ltz v6, :cond_5

    const/16 v8, 0x17

    if-gt v6, v8, :cond_5

    if-ltz v7, :cond_5

    const/16 v8, 0x3b

    if-le v7, v8, :cond_2

    move v8, v4

    goto/16 :goto_3

    .line 77
    :cond_2
    const-string v8, "days"

    invoke-virtual {v0, v8}, Lorg/json/JSONObject;->optJSONArray(Ljava/lang/String;)Lorg/json/JSONArray;

    move-result-object v8

    invoke-static {v8}, Lcom/waislamah/app/Reminders;->daysOf(Lorg/json/JSONArray;)[I

    move-result-object v8

    .line 78
    const-string v9, "Africa/Cairo"

    invoke-static {v9}, Ljava/util/TimeZone;->getTimeZone(Ljava/lang/String;)Ljava/util/TimeZone;

    move-result-object v16

    move-wide v9, v12

    move v4, v11

    move-object/from16 v11, v16

    invoke-static/range {v6 .. v11}, Lcom/waislamah/app/Reminders;->nextOccurrence(II[IJLjava/util/TimeZone;)J

    move-result-wide v6

    .line 79
    const-wide/16 v8, 0x0

    cmp-long v8, v6, v8

    if-gtz v8, :cond_3

    const/4 v8, 0x0

    goto/16 :goto_3

    .line 81
    :cond_3
    new-instance v8, Landroid/content/Intent;

    const-class v9, Lcom/waislamah/app/ReminderReceiver;

    invoke-direct {v8, v1, v9}, Landroid/content/Intent;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    .line 82
    const-string v9, "com.waislamah.app.REMINDER"

    invoke-virtual {v8, v9}, Landroid/content/Intent;->setAction(Ljava/lang/String;)Landroid/content/Intent;

    .line 83
    const-string v9, "reminder_id"

    const-string v10, "id"

    new-instance v11, Ljava/lang/StringBuilder;

    invoke-direct {v11}, Ljava/lang/StringBuilder;-><init>()V

    const-string v4, "reminder"

    invoke-virtual {v11, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object v4

    invoke-virtual {v4, v14}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    move-result-object v4

    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v4

    invoke-virtual {v0, v10, v4}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object v4

    invoke-virtual {v8, v9, v4}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 84
    const-string v4, "reminder_title"

    const-string v9, "title"

    const-string v10, "\u062a\u0630\u0643\u064a\u0631"

    invoke-virtual {v0, v9, v10}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object v9

    invoke-virtual {v8, v4, v9}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 85
    const-string v4, "reminder_body"

    const-string v9, "body"

    const-string v10, ""

    invoke-virtual {v0, v9, v10}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object v9

    invoke-virtual {v8, v4, v9}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 86
    const-string v4, "reminder_route"

    const-string v9, "route"

    const-string v10, ""

    invoke-virtual {v0, v9, v10}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object v9

    invoke-virtual {v8, v4, v9}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 87
    const-string v4, "reminder_sound"

    const-string v9, "sound"

    const/4 v10, 0x1

    invoke-virtual {v0, v9, v10}, Lorg/json/JSONObject;->optBoolean(Ljava/lang/String;Z)Z

    move-result v0

    invoke-virtual {v8, v4, v0}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Z)Landroid/content/Intent;

    .line 88
    nop

    .line 89
    nop

    .line 90
    add-int/lit16 v0, v14, 0x12c

    const/high16 v4, 0xc000000

    invoke-static {v1, v0, v8, v4}, Landroid/app/PendingIntent;->getBroadcast(Landroid/content/Context;ILandroid/content/Intent;I)Landroid/app/PendingIntent;

    move-result-object v4
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 92
    :try_start_2
    invoke-static {v3}, Lcom/waislamah/app/Reminders;->canExact(Landroid/app/AlarmManager;)Z

    move-result v0

    if-eqz v0, :cond_4

    const/4 v8, 0x0

    invoke-virtual {v3, v8, v6, v7, v4}, Landroid/app/AlarmManager;->setExactAndAllowWhileIdle(IJLandroid/app/PendingIntent;)V

    goto :goto_1

    .line 93
    :cond_4
    const/4 v8, 0x0

    invoke-virtual {v3, v8, v6, v7, v4}, Landroid/app/AlarmManager;->setAndAllowWhileIdle(IJLandroid/app/PendingIntent;)V
    :try_end_2
    .catch Ljava/lang/SecurityException; {:try_start_2 .. :try_end_2} :catch_0
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 96
    :goto_1
    const/4 v8, 0x0

    goto :goto_2

    .line 94
    :catch_0
    move-exception v0

    .line 95
    const/4 v8, 0x0

    :try_start_3
    invoke-virtual {v3, v8, v6, v7, v4}, Landroid/app/AlarmManager;->setAndAllowWhileIdle(IJLandroid/app/PendingIntent;)V

    .line 97
    :goto_2
    add-int/lit8 v15, v15, 0x1

    goto :goto_3

    .line 76
    :cond_5
    move v8, v4

    goto :goto_3

    .line 74
    :cond_6
    move v8, v4

    .line 72
    :goto_3
    add-int/lit8 v14, v14, 0x1

    move v4, v8

    goto/16 :goto_0

    .line 99
    :cond_7
    const-string v0, "Waislamah"

    new-instance v1, Ljava/lang/StringBuilder;

    invoke-direct {v1}, Ljava/lang/StringBuilder;-><init>()V

    const-string v3, "reminders -> "

    invoke-virtual {v1, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object v1

    invoke-virtual {v1, v15}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    move-result-object v1

    const-string v3, " alarms"

    invoke-virtual {v1, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v1

    invoke-static {v0, v1}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 100
    monitor-exit v2

    return v15

    .line 65
    :catchall_0
    move-exception v0

    monitor-exit v2

    throw v0
.end method

.method public static declared-synchronized scheduleFromApp(Landroid/content/Context;Ljava/lang/String;)I
    .locals 3

    const-class v0, Lcom/waislamah/app/Reminders;

    monitor-enter v0

    .line 54
    const/4 v1, 0x0

    if-eqz p1, :cond_1

    :try_start_0
    invoke-virtual {p1}, Ljava/lang/String;->length()I

    move-result v2
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    if-nez v2, :cond_0

    goto :goto_0

    .line 56
    :cond_0
    :try_start_1
    new-instance v2, Lorg/json/JSONObject;

    invoke-direct {v2, p1}, Lorg/json/JSONObject;-><init>(Ljava/lang/String;)V
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_0
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 60
    nop

    .line 61
    :try_start_2
    const-string v2, "waislamah"

    invoke-virtual {p0, v2, v1}, Landroid/content/Context;->getSharedPreferences(Ljava/lang/String;I)Landroid/content/SharedPreferences;

    move-result-object v1

    invoke-interface {v1}, Landroid/content/SharedPreferences;->edit()Landroid/content/SharedPreferences$Editor;

    move-result-object v1

    const-string v2, "reminders_json"

    invoke-interface {v1, v2, p1}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    move-result-object p1

    invoke-interface {p1}, Landroid/content/SharedPreferences$Editor;->apply()V

    .line 62
    invoke-static {p0}, Lcom/waislamah/app/Reminders;->scheduleAll(Landroid/content/Context;)I

    move-result p0
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    monitor-exit v0

    return p0

    .line 57
    :catch_0
    move-exception p0

    .line 58
    :try_start_3
    const-string p1, "Waislamah"

    const-string v2, "bad reminders from app"

    invoke-static {p1, v2, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 59
    monitor-exit v0

    return v1

    .line 53
    :catchall_0
    move-exception p0

    monitor-exit v0

    throw p0

    .line 54
    :cond_1
    :goto_0
    monitor-exit v0

    return v1
.end method
