.class public final Lcom/waislamah/app/PrayerScheduler;
.super Ljava/lang/Object;
.source "PrayerScheduler.java"


# static fields
.field static final ACTION_ALARM:Ljava/lang/String; = "com.waislamah.app.PRAYER_ALARM"

.field static final ACTION_REFRESH:Ljava/lang/String; = "com.waislamah.app.PRAYER_REFRESH"

.field static final DAYS:I = 0x7

.field static final EXTRA_LABEL:Ljava/lang/String; = "label"

.field static final EXTRA_PRAYER:Ljava/lang/String; = "prayer"

.field static final EXTRA_PREALERT:Ljava/lang/String; = "prealert"

.field static final EXTRA_SOUND:Ljava/lang/String; = "sound"

.field static final EXTRA_TIME:Ljava/lang/String; = "time"

.field static final KEYS:[Ljava/lang/String;

.field static final K_ASR:Ljava/lang/String; = "asr"

.field static final K_CITY:Ljava/lang/String; = "city"

.field static final K_GPS:Ljava/lang/String; = "using_gps"

.field static final K_LAT:Ljava/lang/String; = "lat"

.field static final K_LNG:Ljava/lang/String; = "lng"

.field static final K_METHOD:Ljava/lang/String; = "method"

.field static final K_NEXT:Ljava/lang/String; = "next_at"

.field static final K_NEXT_LABEL:Ljava/lang/String; = "next_label"

.field static final K_PREALERT:Ljava/lang/String; = "prealert_minutes"

.field static final K_REM:Ljava/lang/String; = "reminders"

.field static final K_SCHEDULE:Ljava/lang/String; = "schedule_json"

.field static final K_SCHEDULED:Ljava/lang/String; = "scheduled"

.field static final K_SOUND:Ljava/lang/String; = "adhan_sound"

.field static final K_SOUNDS:Ljava/lang/String; = "adhan_sounds"

.field static final LABELS:[Ljava/lang/String;

.field static final PREFS:Ljava/lang/String; = "waislamah"

.field static final RC_PREALERT:I = 0x64

.field static final RC_REFRESH:I = 0x384

.field static final TZ:Ljava/util/TimeZone;


# direct methods
.method static constructor <clinit>()V
    .locals 5

    .line 55
    const-string v0, "maghrib"

    const-string v1, "isha"

    const-string v2, "fajr"

    const-string v3, "dhuhr"

    const-string v4, "asr"

    filled-new-array {v2, v3, v4, v0, v1}, [Ljava/lang/String;

    move-result-object v0

    sput-object v0, Lcom/waislamah/app/PrayerScheduler;->KEYS:[Ljava/lang/String;

    .line 56
    const-string v0, "\u0627\u0644\u0645\u063a\u0631\u0628"

    const-string v1, "\u0627\u0644\u0639\u0634\u0627\u0621"

    const-string v2, "\u0627\u0644\u0641\u062c\u0631"

    const-string v3, "\u0627\u0644\u0638\u0647\u0631"

    const-string v4, "\u0627\u0644\u0639\u0635\u0631"

    filled-new-array {v2, v3, v4, v0, v1}, [Ljava/lang/String;

    move-result-object v0

    sput-object v0, Lcom/waislamah/app/PrayerScheduler;->LABELS:[Ljava/lang/String;

    .line 57
    const-string v0, "Africa/Cairo"

    invoke-static {v0}, Ljava/util/TimeZone;->getTimeZone(Ljava/lang/String;)Ljava/util/TimeZone;

    move-result-object v0

    sput-object v0, Lcom/waislamah/app/PrayerScheduler;->TZ:Ljava/util/TimeZone;

    return-void
.end method

.method private constructor <init>()V
    .locals 0

    .line 59
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 60
    return-void
.end method

.method static angles(Ljava/lang/String;)[D
    .locals 2

    .line 63
    const-string v0, "mwl"

    invoke-virtual {v0, p0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v0

    const/4 v1, 0x3

    if-eqz v0, :cond_0

    new-array p0, v1, [D

    fill-array-data p0, :array_0

    goto :goto_0

    .line 64
    :cond_0
    const-string v0, "umm"

    invoke-virtual {v0, p0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v0

    if-eqz v0, :cond_1

    new-array p0, v1, [D

    fill-array-data p0, :array_1

    goto :goto_0

    .line 65
    :cond_1
    const-string v0, "karachi"

    invoke-virtual {v0, p0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v0

    if-eqz v0, :cond_2

    new-array p0, v1, [D

    fill-array-data p0, :array_2

    goto :goto_0

    .line 66
    :cond_2
    const-string v0, "isna"

    invoke-virtual {v0, p0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v0

    if-eqz v0, :cond_3

    new-array p0, v1, [D

    fill-array-data p0, :array_3

    goto :goto_0

    .line 67
    :cond_3
    const-string v0, "dubai"

    invoke-virtual {v0, p0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result p0

    if-eqz p0, :cond_4

    new-array p0, v1, [D

    fill-array-data p0, :array_4

    goto :goto_0

    .line 68
    :cond_4
    new-array p0, v1, [D

    fill-array-data p0, :array_5

    .line 63
    :goto_0
    return-object p0

    nop

    :array_0
    .array-data 8
        0x4032000000000000L    # 18.0
        0x4031000000000000L    # 17.0
        0x0
    .end array-data

    :array_1
    .array-data 8
        0x4032800000000000L    # 18.5
        0x0
        0x4056800000000000L    # 90.0
    .end array-data

    :array_2
    .array-data 8
        0x4032000000000000L    # 18.0
        0x4032000000000000L    # 18.0
        0x0
    .end array-data

    :array_3
    .array-data 8
        0x402e000000000000L    # 15.0
        0x402e000000000000L    # 15.0
        0x0
    .end array-data

    :array_4
    .array-data 8
        0x4032333333333333L    # 18.2
        0x4032333333333333L    # 18.2
        0x0
    .end array-data

    :array_5
    .array-data 8
        0x4033800000000000L    # 19.5
        0x4031800000000000L    # 17.5
        0x0
    .end array-data
.end method

.method static canExact(Landroid/app/AlarmManager;)Z
    .locals 2

    .line 72
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    const/16 v1, 0x1f

    if-lt v0, v1, :cond_0

    .line 73
    invoke-virtual {p0}, Landroid/app/AlarmManager;->canScheduleExactAlarms()Z

    move-result p0

    return p0

    .line 75
    :cond_0
    const/4 p0, 0x1

    return p0
.end method

.method public static declared-synchronized cancelAll(Landroid/content/Context;)V
    .locals 6

    const-class v0, Lcom/waislamah/app/PrayerScheduler;

    monitor-enter v0

    .line 110
    :try_start_0
    const-string v1, "alarm"

    invoke-virtual {p0, v1}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    move-result-object v1

    check-cast v1, Landroid/app/AlarmManager;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 111
    if-nez v1, :cond_0

    .line 112
    monitor-exit v0

    return-void

    .line 114
    :cond_0
    const/4 v2, 0x0

    :goto_0
    const/16 v3, 0xdb

    const/high16 v4, 0x24000000

    if-gt v2, v3, :cond_2

    .line 115
    :try_start_1
    new-instance v3, Landroid/content/Intent;

    const-class v5, Lcom/waislamah/app/AlarmReceiver;

    invoke-direct {v3, p0, v5}, Landroid/content/Intent;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    .line 116
    const-string v5, "com.waislamah.app.PRAYER_ALARM"

    invoke-virtual {v3, v5}, Landroid/content/Intent;->setAction(Ljava/lang/String;)Landroid/content/Intent;

    .line 117
    invoke-static {p0, v2, v3, v4}, Landroid/app/PendingIntent;->getBroadcast(Landroid/content/Context;ILandroid/content/Intent;I)Landroid/app/PendingIntent;

    move-result-object v3

    .line 119
    if-eqz v3, :cond_1

    .line 120
    invoke-virtual {v1, v3}, Landroid/app/AlarmManager;->cancel(Landroid/app/PendingIntent;)V

    .line 121
    invoke-virtual {v3}, Landroid/app/PendingIntent;->cancel()V

    .line 114
    :cond_1
    add-int/lit8 v2, v2, 0x1

    goto :goto_0

    .line 124
    :cond_2
    new-instance v2, Landroid/content/Intent;

    const-class v3, Lcom/waislamah/app/AlarmReceiver;

    invoke-direct {v2, p0, v3}, Landroid/content/Intent;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    .line 125
    const-string v3, "com.waislamah.app.PRAYER_REFRESH"

    invoke-virtual {v2, v3}, Landroid/content/Intent;->setAction(Ljava/lang/String;)Landroid/content/Intent;

    .line 126
    const/16 v3, 0x384

    invoke-static {p0, v3, v2, v4}, Landroid/app/PendingIntent;->getBroadcast(Landroid/content/Context;ILandroid/content/Intent;I)Landroid/app/PendingIntent;

    move-result-object p0

    .line 128
    if-eqz p0, :cond_3

    .line 129
    invoke-virtual {v1, p0}, Landroid/app/AlarmManager;->cancel(Landroid/app/PendingIntent;)V

    .line 130
    invoke-virtual {p0}, Landroid/app/PendingIntent;->cancel()V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 132
    :cond_3
    monitor-exit v0

    return-void

    .line 109
    :catchall_0
    move-exception p0

    monitor-exit v0

    throw p0
.end method

.method public static clearLocation(Landroid/content/Context;)V
    .locals 2

    .line 135
    const-string v0, "waislamah"

    const/4 v1, 0x0

    invoke-virtual {p0, v0, v1}, Landroid/content/Context;->getSharedPreferences(Ljava/lang/String;I)Landroid/content/SharedPreferences;

    move-result-object p0

    invoke-interface {p0}, Landroid/content/SharedPreferences;->edit()Landroid/content/SharedPreferences$Editor;

    move-result-object p0

    const-string v0, "lat"

    invoke-interface {p0, v0}, Landroid/content/SharedPreferences$Editor;->remove(Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    move-result-object p0

    const-string v0, "lng"

    invoke-interface {p0, v0}, Landroid/content/SharedPreferences$Editor;->remove(Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    move-result-object p0

    const-string v0, "using_gps"

    invoke-interface {p0, v0, v1}, Landroid/content/SharedPreferences$Editor;->putBoolean(Ljava/lang/String;Z)Landroid/content/SharedPreferences$Editor;

    move-result-object p0

    invoke-interface {p0}, Landroid/content/SharedPreferences$Editor;->apply()V

    .line 136
    return-void
.end method

.method static enabled(Ljava/lang/String;Ljava/lang/String;)Z
    .locals 4

    .line 139
    const/4 v0, 0x0

    if-eqz p0, :cond_3

    invoke-virtual {p0}, Ljava/lang/String;->isEmpty()Z

    move-result v1

    if-eqz v1, :cond_0

    goto :goto_1

    .line 142
    :cond_0
    const-string v1, ","

    invoke-virtual {p0, v1}, Ljava/lang/String;->split(Ljava/lang/String;)[Ljava/lang/String;

    move-result-object p0

    array-length v1, p0

    move v2, v0

    :goto_0
    if-ge v2, v1, :cond_2

    aget-object v3, p0, v2

    .line 143
    invoke-virtual {v3}, Ljava/lang/String;->trim()Ljava/lang/String;

    move-result-object v3

    invoke-virtual {v3, p1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v3

    if-eqz v3, :cond_1

    .line 144
    const/4 p0, 0x1

    return p0

    .line 142
    :cond_1
    add-int/lit8 v2, v2, 0x1

    goto :goto_0

    .line 147
    :cond_2
    return v0

    .line 140
    :cond_3
    :goto_1
    return v0
.end method

.method static epoch(IIII)J
    .locals 8

    .line 151
    sget-object v0, Lcom/waislamah/app/PrayerScheduler;->TZ:Ljava/util/TimeZone;

    invoke-static {v0}, Ljava/util/Calendar;->getInstance(Ljava/util/TimeZone;)Ljava/util/Calendar;

    move-result-object v0

    .line 152
    invoke-virtual {v0}, Ljava/util/Calendar;->clear()V

    .line 153
    add-int/lit8 v3, p1, -0x1

    const/4 v5, 0x0

    const/4 v6, 0x0

    const/4 v7, 0x0

    move-object v1, v0

    move v2, p0

    move v4, p2

    invoke-virtual/range {v1 .. v7}, Ljava/util/Calendar;->set(IIIIII)V

    .line 154
    invoke-virtual {v0}, Ljava/util/Calendar;->getTimeInMillis()J

    move-result-wide p0

    int-to-long p2, p3

    const-wide/32 v0, 0xea60

    mul-long/2addr p2, v0

    add-long/2addr p0, p2

    return-wide p0
.end method

.method static hhmm(I)Ljava/lang/String;
    .locals 4

    .line 158
    div-int/lit8 v0, p0, 0x3c

    .line 159
    rem-int/lit8 p0, p0, 0x3c

    .line 160
    const-string v1, "0"

    const/16 v2, 0xa

    if-ge v0, v2, :cond_0

    new-instance v3, Ljava/lang/StringBuilder;

    invoke-direct {v3}, Ljava/lang/StringBuilder;-><init>()V

    invoke-virtual {v3, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object v3

    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    move-result-object v0

    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v0

    goto :goto_0

    :cond_0
    invoke-static {v0}, Ljava/lang/String;->valueOf(I)Ljava/lang/String;

    move-result-object v0

    :goto_0
    if-ge p0, v2, :cond_1

    new-instance v2, Ljava/lang/StringBuilder;

    invoke-direct {v2}, Ljava/lang/StringBuilder;-><init>()V

    invoke-virtual {v2, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object v1

    invoke-virtual {v1, p0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    move-result-object p0

    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object p0

    goto :goto_1

    :cond_1
    invoke-static {p0}, Ljava/lang/String;->valueOf(I)Ljava/lang/String;

    move-result-object p0

    :goto_1
    new-instance v1, Ljava/lang/StringBuilder;

    invoke-direct {v1}, Ljava/lang/StringBuilder;-><init>()V

    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object v0

    const-string v1, ":"

    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object v0

    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object p0

    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object p0

    return-object p0
.end method

.method static isPrayer(Ljava/lang/String;)Z
    .locals 5

    .line 164
    sget-object v0, Lcom/waislamah/app/PrayerScheduler;->KEYS:[Ljava/lang/String;

    array-length v1, v0

    const/4 v2, 0x0

    move v3, v2

    :goto_0
    if-ge v3, v1, :cond_1

    aget-object v4, v0, v3

    .line 165
    invoke-virtual {v4, p0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v4

    if-eqz v4, :cond_0

    .line 166
    const/4 p0, 0x1

    return p0

    .line 164
    :cond_0
    add-int/lit8 v3, v3, 0x1

    goto :goto_0

    .line 169
    :cond_1
    return v2
.end method

.method public static declared-synchronized reschedule(Landroid/content/Context;)I
    .locals 4

    const-class v0, Lcom/waislamah/app/PrayerScheduler;

    monitor-enter v0

    .line 229
    :try_start_0
    const-string v1, "waislamah"

    const/4 v2, 0x0

    invoke-virtual {p0, v1, v2}, Landroid/content/Context;->getSharedPreferences(Ljava/lang/String;I)Landroid/content/SharedPreferences;

    move-result-object v1

    const-string v2, "schedule_json"

    const/4 v3, 0x0

    invoke-interface {v1, v2, v3}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object v1

    .line 230
    if-eqz v1, :cond_0

    .line 231
    invoke-static {p0, v1}, Lcom/waislamah/app/PrayerScheduler;->scheduleFromApp(Landroid/content/Context;Ljava/lang/String;)I

    move-result v1
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 232
    if-lez v1, :cond_0

    .line 233
    monitor-exit v0

    return v1

    .line 236
    :cond_0
    :try_start_1
    invoke-static {p0}, Lcom/waislamah/app/PrayerScheduler;->scheduleAll(Landroid/content/Context;)I

    move-result p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    monitor-exit v0

    return p0

    .line 228
    :catchall_0
    move-exception p0

    monitor-exit v0

    throw p0
.end method

.method public static saveConfig(Landroid/content/Context;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V
    .locals 2

    .line 240
    const-string v0, "waislamah"

    const/4 v1, 0x0

    invoke-virtual {p0, v0, v1}, Landroid/content/Context;->getSharedPreferences(Ljava/lang/String;I)Landroid/content/SharedPreferences;

    move-result-object p0

    invoke-interface {p0}, Landroid/content/SharedPreferences;->edit()Landroid/content/SharedPreferences$Editor;

    move-result-object p0

    .line 241
    const-string v0, "city"

    invoke-interface {p0, v0, p1}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    move-result-object p0

    .line 242
    const-string p1, "method"

    invoke-interface {p0, p1, p2}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    move-result-object p0

    .line 243
    const-string p1, "asr"

    invoke-interface {p0, p1, p3}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    move-result-object p0

    .line 244
    const-string p1, "reminders"

    invoke-interface {p0, p1, p4}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    move-result-object p0

    .line 245
    invoke-interface {p0}, Landroid/content/SharedPreferences$Editor;->apply()V

    .line 246
    return-void
.end method

.method public static saveLocation(Landroid/content/Context;DD)V
    .locals 2

    .line 249
    const-string v0, "waislamah"

    const/4 v1, 0x0

    invoke-virtual {p0, v0, v1}, Landroid/content/Context;->getSharedPreferences(Ljava/lang/String;I)Landroid/content/SharedPreferences;

    move-result-object p0

    invoke-interface {p0}, Landroid/content/SharedPreferences;->edit()Landroid/content/SharedPreferences$Editor;

    move-result-object p0

    .line 250
    invoke-static {p1, p2}, Ljava/lang/Double;->toString(D)Ljava/lang/String;

    move-result-object p1

    const-string p2, "lat"

    invoke-interface {p0, p2, p1}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    move-result-object p0

    .line 251
    invoke-static {p3, p4}, Ljava/lang/Double;->toString(D)Ljava/lang/String;

    move-result-object p1

    const-string p2, "lng"

    invoke-interface {p0, p2, p1}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    move-result-object p0

    .line 252
    const-string p1, "using_gps"

    const/4 p2, 0x1

    invoke-interface {p0, p1, p2}, Landroid/content/SharedPreferences$Editor;->putBoolean(Ljava/lang/String;Z)Landroid/content/SharedPreferences$Editor;

    move-result-object p0

    .line 253
    invoke-interface {p0}, Landroid/content/SharedPreferences$Editor;->apply()V

    .line 254
    return-void
.end method

.method public static declared-synchronized scheduleAll(Landroid/content/Context;)I
    .locals 50

    move-object/from16 v12, p0

    const-class v13, Lcom/waislamah/app/PrayerScheduler;

    monitor-enter v13

    .line 258
    :try_start_0
    const-string v0, "alarm"

    invoke-virtual {v12, v0}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    move-result-object v0

    move-object v14, v0

    check-cast v14, Landroid/app/AlarmManager;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 259
    const/4 v15, 0x0

    if-nez v14, :cond_0

    .line 260
    monitor-exit v13

    return v15

    .line 263
    :cond_0
    :try_start_1
    invoke-static/range {p0 .. p0}, Lcom/waislamah/app/PrayerScheduler;->cancelAll(Landroid/content/Context;)V

    .line 264
    const-string v0, "waislamah"

    invoke-virtual {v12, v0, v15}, Landroid/content/Context;->getSharedPreferences(Ljava/lang/String;I)Landroid/content/SharedPreferences;

    move-result-object v10

    .line 265
    const-string v0, "city"

    const-string v1, "matareya"

    invoke-interface {v10, v0, v1}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object v0

    invoke-static {v0}, Lcom/waislamah/app/Cities;->byId(Ljava/lang/String;)Lcom/waislamah/app/Cities$City;

    move-result-object v1

    .line 266
    const-string v0, "method"

    const-string v2, "egypt"

    invoke-interface {v10, v0, v2}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object v2

    .line 267
    const-string v0, "asr"

    const-string v3, "standard"

    invoke-interface {v10, v0, v3}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object v0

    .line 268
    const-string v3, "hanafi"

    invoke-virtual {v3, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v0

    if-eqz v0, :cond_1

    const-wide/high16 v3, 0x4000000000000000L    # 2.0

    goto :goto_0

    :cond_1
    const-wide/high16 v3, 0x3ff0000000000000L    # 1.0

    :goto_0
    move-wide/from16 v32, v3

    .line 269
    const-string v0, "reminders"

    const-string v3, "fajr,dhuhr,asr,maghrib,isha"

    invoke-interface {v10, v0, v3}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object v11

    .line 270
    const-string v0, "adhan_sound"

    const-string v3, "full"

    invoke-interface {v10, v0, v3}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object v9

    .line 271
    const-string v0, "prealert_minutes"

    invoke-interface {v10, v0, v15}, Landroid/content/SharedPreferences;->getInt(Ljava/lang/String;I)I

    move-result v34
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_2
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 272
    nop

    .line 274
    const/4 v3, 0x0

    :try_start_2
    const-string v0, "adhan_sounds"

    invoke-interface {v10, v0, v3}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object v0

    .line 275
    if-eqz v0, :cond_2

    .line 276
    new-instance v4, Lorg/json/JSONObject;

    invoke-direct {v4, v0}, Lorg/json/JSONObject;-><init>(Ljava/lang/String;)V
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_0
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    goto :goto_1

    .line 275
    :cond_2
    move-object v4, v3

    .line 280
    :goto_1
    move-object v8, v4

    goto :goto_2

    .line 278
    :catch_0
    move-exception v0

    .line 279
    :try_start_3
    const-string v4, "Waislamah"

    const-string v5, "bad per-prayer sounds"

    invoke-static {v4, v5, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    move-object v8, v3

    .line 281
    :goto_2
    invoke-static {v2}, Lcom/waislamah/app/PrayerScheduler;->angles(Ljava/lang/String;)[D

    move-result-object v35

    .line 283
    invoke-static {v1}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 284
    invoke-static {v1}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 285
    nop

    .line 286
    const-string v0, "lat"

    invoke-interface {v10, v0, v3}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object v0

    .line 287
    const-string v1, "lng"

    invoke-interface {v10, v1, v3}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object v1
    :try_end_3
    .catch Ljava/lang/Exception; {:try_start_3 .. :try_end_3} :catch_2
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 288
    const-wide/16 v2, 0x0

    const/4 v7, 0x1

    if-eqz v0, :cond_4

    if-eqz v1, :cond_4

    .line 290
    :try_start_4
    invoke-static {v0}, Ljava/lang/Double;->parseDouble(Ljava/lang/String;)D

    move-result-wide v4

    .line 291
    invoke-static {v1}, Ljava/lang/Double;->parseDouble(Ljava/lang/String;)D

    move-result-wide v0
    :try_end_4
    .catch Ljava/lang/Exception; {:try_start_4 .. :try_end_4} :catch_1
    .catchall {:try_start_4 .. :try_end_4} :catchall_0

    .line 292
    const-wide v16, -0x3fa9800000000000L    # -90.0

    cmpl-double v6, v4, v16

    if-ltz v6, :cond_3

    const-wide v16, 0x4056800000000000L    # 90.0

    cmpg-double v6, v4, v16

    if-gtz v6, :cond_3

    const-wide v16, -0x3f99800000000000L    # -180.0

    cmpl-double v6, v0, v16

    if-ltz v6, :cond_3

    const-wide v16, 0x4066800000000000L    # 180.0

    cmpg-double v6, v0, v16

    if-gtz v6, :cond_3

    .line 293
    nop

    .line 294
    nop

    .line 295
    move-wide v2, v4

    move v4, v7

    goto :goto_3

    .line 299
    :cond_3
    move-wide v0, v2

    move v4, v15

    :goto_3
    move-wide/from16 v38, v0

    move-wide/from16 v36, v2

    move v0, v4

    goto :goto_4

    .line 297
    :catch_1
    move-exception v0

    .line 298
    :try_start_5
    const-string v1, "Waislamah"

    const-string v4, "bad saved location"

    invoke-static {v1, v4, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 302
    :cond_4
    move-wide/from16 v36, v2

    move-wide/from16 v38, v36

    move v0, v15

    :goto_4
    new-instance v40, Lcom/waislamah/app/PrayerCalc;

    invoke-direct/range {v40 .. v40}, Lcom/waislamah/app/PrayerCalc;-><init>()V

    .line 303
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    move-result-wide v5

    .line 304
    sget-object v1, Lcom/waislamah/app/PrayerScheduler;->TZ:Ljava/util/TimeZone;

    invoke-static {v1}, Ljava/util/Calendar;->getInstance(Ljava/util/TimeZone;)Ljava/util/Calendar;

    move-result-object v41

    .line 305
    nop

    .line 306
    nop

    .line 307
    const-string v1, ""

    .line 308
    const-wide v42, 0x7fffffffffffffffL

    move v2, v15

    move v3, v2

    move-wide/from16 v44, v42

    :goto_5
    const/4 v4, 0x7

    if-ge v3, v4, :cond_9

    .line 309
    invoke-virtual/range {v41 .. v41}, Ljava/util/Calendar;->clone()Ljava/lang/Object;

    move-result-object v4

    check-cast v4, Ljava/util/Calendar;

    .line 310
    const/4 v15, 0x5

    invoke-virtual {v4, v15, v3}, Ljava/util/Calendar;->add(II)V

    .line 311
    invoke-virtual {v4, v7}, Ljava/util/Calendar;->get(I)I

    move-result v15

    .line 312
    const/4 v7, 0x2

    invoke-virtual {v4, v7}, Ljava/util/Calendar;->get(I)I

    move-result v17

    const/16 v46, 0x1

    add-int/lit8 v7, v17, 0x1

    .line 313
    move-object/from16 v47, v10

    const/4 v10, 0x5

    invoke-virtual {v4, v10}, Ljava/util/Calendar;->get(I)I

    move-result v10

    .line 314
    const/4 v4, 0x0

    aget-wide v24, v35, v4

    aget-wide v26, v35, v46

    move/from16 v48, v0

    move-object/from16 v49, v1

    const/4 v4, 0x2

    aget-wide v0, v35, v4

    double-to-int v0, v0

    sget-object v31, Lcom/waislamah/app/PrayerScheduler;->TZ:Ljava/util/TimeZone;

    move-object/from16 v16, v40

    move/from16 v17, v15

    move/from16 v18, v7

    move/from16 v19, v10

    move-wide/from16 v20, v36

    move-wide/from16 v22, v38

    move/from16 v28, v0

    move-wide/from16 v29, v32

    invoke-virtual/range {v16 .. v31}, Lcom/waislamah/app/PrayerCalc;->compute(IIIDDDDIDLjava/util/TimeZone;)Lcom/waislamah/app/PrayerCalc$Times;

    move-result-object v0

    .line 315
    move/from16 v16, v2

    const/4 v4, 0x0

    :goto_6
    sget-object v1, Lcom/waislamah/app/PrayerScheduler;->KEYS:[Ljava/lang/String;

    array-length v2, v1

    if-ge v4, v2, :cond_8

    .line 316
    aget-object v2, v1, v4

    .line 317
    invoke-static {v11, v2}, Lcom/waislamah/app/PrayerScheduler;->enabled(Ljava/lang/String;Ljava/lang/String;)Z

    move-result v1

    if-nez v1, :cond_5

    .line 318
    move-object/from16 v17, v0

    goto :goto_7

    .line 320
    :cond_5
    iget-object v1, v0, Lcom/waislamah/app/PrayerCalc$Times;->minutes:[I

    aget v1, v1, v4

    move-object/from16 v17, v0

    invoke-static {v15, v7, v10, v1}, Lcom/waislamah/app/PrayerScheduler;->epoch(IIII)J

    move-result-wide v0

    .line 321
    const-wide/16 v18, 0x7d0

    add-long v18, v5, v18

    cmp-long v18, v0, v18

    if-gtz v18, :cond_6

    .line 322
    nop

    .line 315
    :goto_7
    move/from16 v22, v3

    move/from16 v26, v4

    move-wide/from16 v27, v5

    move/from16 v18, v7

    move-object/from16 v29, v9

    move v0, v10

    move-object/from16 v30, v11

    move-object/from16 v19, v17

    move/from16 v20, v46

    move-object/from16 v23, v47

    move-object/from16 v17, v8

    goto/16 :goto_8

    .line 324
    :cond_6
    move-wide/from16 v18, v5

    invoke-static {v8, v2, v9}, Lcom/waislamah/app/PrayerScheduler;->soundFor(Lorg/json/JSONObject;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object v5

    .line 325
    new-instance v6, Landroid/content/Intent;

    move/from16 v20, v7

    const-class v7, Lcom/waislamah/app/AlarmReceiver;

    invoke-direct {v6, v12, v7}, Landroid/content/Intent;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    .line 326
    const-string v7, "com.waislamah.app.PRAYER_ALARM"

    invoke-virtual {v6, v7}, Landroid/content/Intent;->setAction(Ljava/lang/String;)Landroid/content/Intent;

    .line 327
    const-string v7, "prayer"

    invoke-virtual {v6, v7, v2}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 328
    const-string v7, "label"

    sget-object v21, Lcom/waislamah/app/PrayerScheduler;->LABELS:[Ljava/lang/String;

    move-object/from16 v22, v2

    aget-object v2, v21, v4

    invoke-virtual {v6, v7, v2}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 329
    const-string v2, "time"

    move-object/from16 v7, v17

    move-object/from16 v17, v8

    iget-object v8, v7, Lcom/waislamah/app/PrayerCalc$Times;->minutes:[I

    aget v8, v8, v4

    invoke-static {v8}, Lcom/waislamah/app/PrayerScheduler;->hhmm(I)Ljava/lang/String;

    move-result-object v8

    invoke-virtual {v6, v2, v8}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 330
    const-string v2, "sound"

    invoke-virtual {v6, v2, v5}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 331
    mul-int/lit8 v2, v3, 0xa

    add-int v5, v2, v4

    const/high16 v8, 0xc000000

    invoke-static {v12, v5, v6, v8}, Landroid/app/PendingIntent;->getBroadcast(Landroid/content/Context;ILandroid/content/Intent;I)Landroid/app/PendingIntent;

    move-result-object v5

    .line 333
    invoke-static {v12, v14, v0, v1, v5}, Lcom/waislamah/app/PrayerScheduler;->setAlarm(Landroid/content/Context;Landroid/app/AlarmManager;JLandroid/app/PendingIntent;)V

    .line 334
    add-int/lit8 v2, v2, 0x64

    add-int v6, v2, v4

    aget-object v8, v21, v4

    iget-object v2, v7, Lcom/waislamah/app/PrayerCalc$Times;->minutes:[I

    aget v2, v2, v4

    .line 335
    invoke-static {v2}, Lcom/waislamah/app/PrayerScheduler;->hhmm(I)Ljava/lang/String;

    move-result-object v23

    .line 334
    move-wide/from16 v24, v0

    move-object/from16 v1, p0

    move-object/from16 v0, v22

    move-object v2, v14

    move/from16 v22, v3

    move/from16 v26, v4

    move-wide/from16 v3, v24

    move-wide/from16 v27, v18

    move/from16 v5, v34

    move-object/from16 v19, v7

    move/from16 v18, v20

    move/from16 v20, v46

    move-object v7, v0

    move-object/from16 v29, v9

    move-object/from16 v9, v23

    move v0, v10

    move-object/from16 v30, v11

    move-object/from16 v23, v47

    move-wide/from16 v10, v27

    invoke-static/range {v1 .. v11}, Lcom/waislamah/app/PrayerScheduler;->schedulePrealert(Landroid/content/Context;Landroid/app/AlarmManager;JIILjava/lang/String;Ljava/lang/String;Ljava/lang/String;J)V

    .line 336
    add-int/lit8 v16, v16, 0x1

    .line 337
    cmp-long v1, v24, v44

    if-gez v1, :cond_7

    .line 338
    nop

    .line 339
    aget-object v49, v21, v26

    move-wide/from16 v44, v24

    .line 315
    :cond_7
    :goto_8
    add-int/lit8 v4, v26, 0x1

    move v10, v0

    move-object/from16 v8, v17

    move/from16 v7, v18

    move-object/from16 v0, v19

    move/from16 v46, v20

    move/from16 v3, v22

    move-object/from16 v47, v23

    move-wide/from16 v5, v27

    move-object/from16 v9, v29

    move-object/from16 v11, v30

    goto/16 :goto_6

    .line 308
    :cond_8
    move/from16 v22, v3

    move-wide/from16 v27, v5

    move-object/from16 v17, v8

    move-object/from16 v29, v9

    move-object/from16 v30, v11

    move/from16 v20, v46

    move-object/from16 v23, v47

    add-int/lit8 v3, v22, 0x1

    move/from16 v2, v16

    move/from16 v7, v20

    move-object/from16 v10, v23

    move/from16 v0, v48

    move-object/from16 v1, v49

    const/4 v15, 0x0

    goto/16 :goto_5

    .line 343
    :cond_9
    move/from16 v48, v0

    move-object/from16 v49, v1

    move-wide/from16 v27, v5

    move-object/from16 v23, v10

    invoke-static/range {p0 .. p0}, Lcom/waislamah/app/PrayerScheduler;->scheduleRefresh(Landroid/content/Context;)V

    .line 344
    invoke-interface/range {v23 .. v23}, Landroid/content/SharedPreferences;->edit()Landroid/content/SharedPreferences$Editor;

    move-result-object v0

    const-string v1, "scheduled"

    .line 345
    invoke-interface {v0, v1, v2}, Landroid/content/SharedPreferences$Editor;->putInt(Ljava/lang/String;I)Landroid/content/SharedPreferences$Editor;

    move-result-object v0

    const-string v1, "next_at"

    .line 346
    cmp-long v3, v44, v42

    if-nez v3, :cond_a

    const-wide/16 v44, 0x0

    :cond_a
    move-wide/from16 v3, v44

    invoke-interface {v0, v1, v3, v4}, Landroid/content/SharedPreferences$Editor;->putLong(Ljava/lang/String;J)Landroid/content/SharedPreferences$Editor;

    move-result-object v0

    const-string v1, "next_label"

    .line 347
    move-object/from16 v3, v49

    invoke-interface {v0, v1, v3}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    move-result-object v0

    const-string v1, "schedule_at"

    .line 348
    move-wide/from16 v3, v27

    invoke-interface {v0, v1, v3, v4}, Landroid/content/SharedPreferences$Editor;->putLong(Ljava/lang/String;J)Landroid/content/SharedPreferences$Editor;

    move-result-object v0

    const-string v1, "using_gps"

    .line 349
    move/from16 v15, v48

    invoke-interface {v0, v1, v15}, Landroid/content/SharedPreferences$Editor;->putBoolean(Ljava/lang/String;Z)Landroid/content/SharedPreferences$Editor;

    move-result-object v0

    .line 350
    invoke-interface {v0}, Landroid/content/SharedPreferences$Editor;->apply()V

    .line 351
    invoke-static/range {p0 .. p0}, Lcom/waislamah/app/PrayerWidget;->refresh(Landroid/content/Context;)V

    .line 352
    const-string v0, "Waislamah"

    new-instance v1, Ljava/lang/StringBuilder;

    invoke-direct {v1}, Ljava/lang/StringBuilder;-><init>()V

    const-string v3, "native schedule -> "

    invoke-virtual {v1, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object v1

    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    move-result-object v1

    const-string v3, " alarms"

    invoke-virtual {v1, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v1

    invoke-static {v0, v1}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I
    :try_end_5
    .catch Ljava/lang/Exception; {:try_start_5 .. :try_end_5} :catch_2
    .catchall {:try_start_5 .. :try_end_5} :catchall_0

    .line 353
    monitor-exit v13

    return v2

    .line 354
    :catch_2
    move-exception v0

    .line 355
    :try_start_6
    const-string v1, "Waislamah"

    const-string v2, "native schedule failed"

    invoke-static {v1, v2, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_0

    .line 356
    monitor-exit v13

    const/4 v1, 0x0

    return v1

    .line 257
    :catchall_0
    move-exception v0

    monitor-exit v13

    throw v0
.end method

.method public static declared-synchronized scheduleFromApp(Landroid/content/Context;Ljava/lang/String;)I
    .locals 36

    move-object/from16 v0, p0

    move-object/from16 v1, p1

    const-class v12, Lcom/waislamah/app/PrayerScheduler;

    monitor-enter v12

    .line 362
    :try_start_0
    const-string v2, "alarm"

    invoke-virtual {v0, v2}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    move-result-object v2

    move-object v13, v2

    check-cast v13, Landroid/app/AlarmManager;

    .line 363
    const/4 v14, 0x0

    if-eqz v13, :cond_13

    if-eqz v1, :cond_13

    invoke-virtual/range {p1 .. p1}, Ljava/lang/String;->length()I

    move-result v2
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    if-nez v2, :cond_0

    move-object/from16 v21, v12

    goto/16 :goto_d

    .line 367
    :cond_0
    :try_start_1
    new-instance v2, Lorg/json/JSONObject;

    invoke-direct {v2, v1}, Lorg/json/JSONObject;-><init>(Ljava/lang/String;)V

    .line 368
    const-string v3, "days"

    invoke-virtual {v2, v3}, Lorg/json/JSONObject;->optJSONArray(Ljava/lang/String;)Lorg/json/JSONArray;

    move-result-object v15
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 369
    if-nez v15, :cond_1

    .line 370
    monitor-exit v12

    return v14

    .line 372
    :cond_1
    :try_start_2
    const-string v3, "notify"

    invoke-virtual {v2, v3}, Lorg/json/JSONObject;->optJSONObject(Ljava/lang/String;)Lorg/json/JSONObject;

    move-result-object v3

    .line 373
    if-eqz v3, :cond_2

    const-string v4, "sound"

    const-string v5, "full"

    invoke-virtual {v3, v4, v5}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object v4

    goto :goto_0

    :cond_2
    const-string v4, "full"

    :goto_0
    move-object v10, v4

    .line 374
    const/4 v4, 0x0

    if-eqz v3, :cond_3

    const-string v5, "prayers"

    invoke-virtual {v3, v5}, Lorg/json/JSONObject;->optJSONObject(Ljava/lang/String;)Lorg/json/JSONObject;

    move-result-object v5

    move-object v11, v5

    goto :goto_1

    :cond_3
    move-object v11, v4

    .line 375
    :goto_1
    if-eqz v3, :cond_4

    const-string v4, "sounds"

    invoke-virtual {v3, v4}, Lorg/json/JSONObject;->optJSONObject(Ljava/lang/String;)Lorg/json/JSONObject;

    move-result-object v4

    :cond_4
    move-object v9, v4

    .line 376
    if-eqz v3, :cond_5

    const-string v4, "prealert"

    invoke-virtual {v3, v4, v14}, Lorg/json/JSONObject;->optInt(Ljava/lang/String;I)I

    move-result v3

    move v8, v3

    goto :goto_2

    :cond_5
    move v8, v14

    .line 377
    :goto_2
    const-string v3, "place"

    invoke-virtual {v2, v3}, Lorg/json/JSONObject;->optJSONObject(Ljava/lang/String;)Lorg/json/JSONObject;

    move-result-object v3

    .line 378
    const-string v4, "method"

    invoke-virtual {v2, v4}, Lorg/json/JSONObject;->optJSONObject(Ljava/lang/String;)Lorg/json/JSONObject;

    move-result-object v4

    .line 379
    const-string v5, "waislamah"

    invoke-virtual {v0, v5, v14}, Landroid/content/Context;->getSharedPreferences(Ljava/lang/String;I)Landroid/content/SharedPreferences;

    move-result-object v16

    .line 380
    invoke-interface/range {v16 .. v16}, Landroid/content/SharedPreferences;->edit()Landroid/content/SharedPreferences$Editor;

    move-result-object v5

    const-string v6, "schedule_json"

    .line 381
    invoke-interface {v5, v6, v1}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    move-result-object v1

    const-string v5, "method"

    .line 382
    if-eqz v4, :cond_6

    const-string v6, "id"

    const-string v7, "egypt"

    invoke-virtual {v4, v6, v7}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object v4

    goto :goto_3

    :cond_6
    const-string v4, "egypt"

    :goto_3
    invoke-interface {v1, v5, v4}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    move-result-object v1

    const-string v4, "asr"

    const-string v5, "asr"

    const-string v6, "standard"

    .line 383
    invoke-virtual {v2, v5, v6}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object v2

    invoke-interface {v1, v4, v2}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    move-result-object v1

    const-string v2, "adhan_sound"

    .line 384
    invoke-interface {v1, v2, v10}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    move-result-object v1

    const-string v2, "adhan_sounds"

    .line 385
    if-eqz v9, :cond_7

    invoke-virtual {v9}, Lorg/json/JSONObject;->toString()Ljava/lang/String;

    move-result-object v4

    goto :goto_4

    :cond_7
    const-string v4, "{}"

    :goto_4
    invoke-interface {v1, v2, v4}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    move-result-object v1

    const-string v2, "prealert_minutes"

    .line 386
    invoke-interface {v1, v2, v8}, Landroid/content/SharedPreferences$Editor;->putInt(Ljava/lang/String;I)Landroid/content/SharedPreferences$Editor;

    move-result-object v1

    .line 387
    if-eqz v3, :cond_8

    const-string v2, "lat"

    invoke-virtual {v3, v2}, Lorg/json/JSONObject;->has(Ljava/lang/String;)Z

    move-result v2

    if-eqz v2, :cond_8

    const-string v2, "lng"

    invoke-virtual {v3, v2}, Lorg/json/JSONObject;->has(Ljava/lang/String;)Z

    move-result v2

    if-eqz v2, :cond_8

    .line 388
    const-string v2, "lat"

    const-string v4, "lat"

    const-wide/16 v5, 0x0

    invoke-virtual {v3, v4, v5, v6}, Lorg/json/JSONObject;->optDouble(Ljava/lang/String;D)D

    move-result-wide v17

    invoke-static/range {v17 .. v18}, Ljava/lang/Double;->toString(D)Ljava/lang/String;

    move-result-object v4

    invoke-interface {v1, v2, v4}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    .line 389
    const-string v2, "lng"

    const-string v4, "lng"

    invoke-virtual {v3, v4, v5, v6}, Lorg/json/JSONObject;->optDouble(Ljava/lang/String;D)D

    move-result-wide v3

    invoke-static {v3, v4}, Ljava/lang/Double;->toString(D)Ljava/lang/String;

    move-result-object v3

    invoke-interface {v1, v2, v3}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    .line 391
    :cond_8
    invoke-interface {v1}, Landroid/content/SharedPreferences$Editor;->apply()V

    .line 393
    invoke-static/range {p0 .. p0}, Lcom/waislamah/app/PrayerScheduler;->cancelAll(Landroid/content/Context;)V

    .line 394
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    move-result-wide v6

    .line 395
    nop

    .line 396
    nop

    .line 397
    const-string v1, ""

    .line 398
    const-wide v17, 0x7fffffffffffffffL

    move v2, v14

    move v5, v2

    move-wide/from16 v3, v17

    :goto_5
    invoke-virtual {v15}, Lorg/json/JSONArray;->length()I

    move-result v14

    move-wide/from16 v19, v3

    if-ge v5, v14, :cond_11

    .line 399
    invoke-virtual {v15, v5}, Lorg/json/JSONArray;->optJSONObject(I)Lorg/json/JSONObject;

    move-result-object v14

    .line 400
    if-nez v14, :cond_9

    .line 401
    goto :goto_6

    .line 403
    :cond_9
    const-string v3, "times"

    invoke-virtual {v14, v3}, Lorg/json/JSONObject;->optJSONArray(Ljava/lang/String;)Lorg/json/JSONArray;

    move-result-object v14

    .line 404
    if-nez v14, :cond_a

    .line 405
    nop

    .line 398
    :goto_6
    move/from16 v27, v5

    move-wide/from16 v32, v6

    move/from16 v28, v8

    move-object/from16 v29, v9

    move-object v14, v11

    move-object/from16 v21, v12

    move-object/from16 v25, v15

    move-wide/from16 v3, v19

    move-object v12, v10

    goto/16 :goto_a

    .line 407
    :cond_a
    move-wide/from16 v23, v19

    const/4 v3, 0x0

    move-object/from16 v19, v1

    move/from16 v20, v2

    :goto_7
    invoke-virtual {v14}, Lorg/json/JSONArray;->length()I

    move-result v1

    if-ge v3, v1, :cond_10

    .line 408
    invoke-virtual {v14, v3}, Lorg/json/JSONArray;->optJSONObject(I)Lorg/json/JSONObject;

    move-result-object v1

    .line 409
    if-nez v1, :cond_b

    .line 410
    move-object/from16 v22, v11

    move-object/from16 v21, v12

    move-object/from16 p1, v14

    move-object/from16 v25, v15

    const-wide/16 v14, 0x0

    goto :goto_8

    .line 412
    :cond_b
    const-string v2, "key"

    const-string v4, ""

    invoke-virtual {v1, v2, v4}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object v4

    .line 413
    invoke-static {v4}, Lcom/waislamah/app/PrayerScheduler;->isPrayer(Ljava/lang/String;)Z

    move-result v2

    if-nez v2, :cond_c

    .line 414
    move-object/from16 v22, v11

    move-object/from16 v21, v12

    move-object/from16 p1, v14

    move-object/from16 v25, v15

    const-wide/16 v14, 0x0

    goto :goto_8

    .line 416
    :cond_c
    if-eqz v11, :cond_d

    const/4 v2, 0x1

    invoke-virtual {v11, v4, v2}, Lorg/json/JSONObject;->optBoolean(Ljava/lang/String;Z)Z

    move-result v2

    if-nez v2, :cond_d

    .line 417
    move-object/from16 v22, v11

    move-object/from16 v21, v12

    move-object/from16 p1, v14

    move-object/from16 v25, v15

    const-wide/16 v14, 0x0

    goto :goto_8

    .line 419
    :cond_d
    const-string v2, "epochMs"
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_1
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    move-object/from16 v22, v11

    move-object/from16 v21, v12

    move-object/from16 p1, v14

    move-object/from16 v25, v15

    const-wide/16 v14, 0x0

    :try_start_3
    invoke-virtual {v1, v2, v14, v15}, Lorg/json/JSONObject;->optLong(Ljava/lang/String;J)J

    move-result-wide v11

    .line 420
    const-wide/16 v26, 0x7d0

    add-long v26, v6, v26

    cmp-long v2, v11, v26

    if-gtz v2, :cond_e

    .line 421
    nop

    .line 407
    :goto_8
    move/from16 v26, v3

    move/from16 v27, v5

    move-wide/from16 v32, v6

    move/from16 v28, v8

    move-object/from16 v29, v9

    move-object v12, v10

    move-wide/from16 v30, v14

    move-object/from16 v14, v22

    goto/16 :goto_9

    .line 423
    :cond_e
    const-string v2, "name"

    invoke-virtual {v1, v2, v4}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object v2

    .line 424
    const-string v14, "clock"

    const-string v15, ""

    invoke-virtual {v1, v14, v15}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object v14

    .line 425
    invoke-static {v9, v4, v10}, Lcom/waislamah/app/PrayerScheduler;->soundFor(Lorg/json/JSONObject;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object v1

    .line 426
    new-instance v15, Landroid/content/Intent;

    move-wide/from16 v28, v6

    const-class v6, Lcom/waislamah/app/AlarmReceiver;

    invoke-direct {v15, v0, v6}, Landroid/content/Intent;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    .line 427
    const-string v6, "com.waislamah.app.PRAYER_ALARM"

    invoke-virtual {v15, v6}, Landroid/content/Intent;->setAction(Ljava/lang/String;)Landroid/content/Intent;

    .line 428
    const-string v6, "prayer"

    invoke-virtual {v15, v6, v4}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 429
    const-string v6, "label"

    invoke-virtual {v15, v6, v2}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 430
    const-string v6, "time"

    invoke-virtual {v15, v6, v14}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 431
    const-string v6, "sound"

    invoke-virtual {v15, v6, v1}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 432
    mul-int/lit8 v1, v5, 0xa

    add-int v6, v1, v3

    const/high16 v7, 0xc000000

    invoke-static {v0, v6, v15, v7}, Landroid/app/PendingIntent;->getBroadcast(Landroid/content/Context;ILandroid/content/Intent;I)Landroid/app/PendingIntent;

    move-result-object v6

    .line 434
    invoke-static {v0, v13, v11, v12, v6}, Lcom/waislamah/app/PrayerScheduler;->setAlarm(Landroid/content/Context;Landroid/app/AlarmManager;JLandroid/app/PendingIntent;)V

    .line 435
    add-int/lit8 v1, v1, 0x64

    add-int v6, v1, v3

    move-object/from16 v1, p0

    move-object v15, v2

    move-object v2, v13

    move/from16 v26, v3

    move-object v7, v4

    const-wide/16 v30, 0x0

    move-wide v3, v11

    move/from16 v27, v5

    move v5, v8

    move-wide/from16 v32, v28

    move/from16 v28, v8

    move-object v8, v15

    move-object/from16 v29, v9

    move-object v9, v14

    move-wide/from16 v34, v11

    move-object/from16 v14, v22

    move-object v12, v10

    move-wide/from16 v10, v32

    invoke-static/range {v1 .. v11}, Lcom/waislamah/app/PrayerScheduler;->schedulePrealert(Landroid/content/Context;Landroid/app/AlarmManager;JIILjava/lang/String;Ljava/lang/String;Ljava/lang/String;J)V

    .line 437
    add-int/lit8 v20, v20, 0x1

    .line 438
    cmp-long v1, v34, v23

    if-gez v1, :cond_f

    .line 439
    nop

    .line 440
    move-object/from16 v19, v15

    move-wide/from16 v23, v34

    .line 407
    :cond_f
    :goto_9
    add-int/lit8 v3, v26, 0x1

    move-object v10, v12

    move-object v11, v14

    move-object/from16 v12, v21

    move-object/from16 v15, v25

    move/from16 v5, v27

    move/from16 v8, v28

    move-object/from16 v9, v29

    move-wide/from16 v6, v32

    move-object/from16 v14, p1

    goto/16 :goto_7

    :cond_10
    move/from16 v27, v5

    move-wide/from16 v32, v6

    move/from16 v28, v8

    move-object/from16 v29, v9

    move-object v14, v11

    move-object/from16 v21, v12

    move-object/from16 v25, v15

    move-object v12, v10

    move-object/from16 v1, v19

    move/from16 v2, v20

    move-wide/from16 v3, v23

    .line 398
    :goto_a
    add-int/lit8 v5, v27, 0x1

    move-object v10, v12

    move-object v11, v14

    move-object/from16 v12, v21

    move-object/from16 v15, v25

    move/from16 v8, v28

    move-object/from16 v9, v29

    move-wide/from16 v6, v32

    const/4 v14, 0x0

    goto/16 :goto_5

    .line 444
    :cond_11
    move-wide/from16 v32, v6

    move-object/from16 v21, v12

    const-wide/16 v30, 0x0

    invoke-static/range {p0 .. p0}, Lcom/waislamah/app/PrayerScheduler;->scheduleRefresh(Landroid/content/Context;)V

    .line 445
    invoke-interface/range {v16 .. v16}, Landroid/content/SharedPreferences;->edit()Landroid/content/SharedPreferences$Editor;

    move-result-object v3

    const-string v4, "scheduled"

    .line 446
    invoke-interface {v3, v4, v2}, Landroid/content/SharedPreferences$Editor;->putInt(Ljava/lang/String;I)Landroid/content/SharedPreferences$Editor;

    move-result-object v3

    const-string v4, "next_at"

    .line 447
    cmp-long v5, v19, v17

    if-nez v5, :cond_12

    move-wide/from16 v5, v30

    goto :goto_b

    :cond_12
    move-wide/from16 v5, v19

    :goto_b
    invoke-interface {v3, v4, v5, v6}, Landroid/content/SharedPreferences$Editor;->putLong(Ljava/lang/String;J)Landroid/content/SharedPreferences$Editor;

    move-result-object v3

    const-string v4, "next_label"

    .line 448
    invoke-interface {v3, v4, v1}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    move-result-object v1

    const-string v3, "schedule_at"

    .line 449
    move-wide/from16 v4, v32

    invoke-interface {v1, v3, v4, v5}, Landroid/content/SharedPreferences$Editor;->putLong(Ljava/lang/String;J)Landroid/content/SharedPreferences$Editor;

    move-result-object v1

    .line 450
    invoke-interface {v1}, Landroid/content/SharedPreferences$Editor;->apply()V

    .line 451
    invoke-static/range {p0 .. p0}, Lcom/waislamah/app/PrayerWidget;->refresh(Landroid/content/Context;)V

    .line 452
    const-string v0, "Waislamah"

    new-instance v1, Ljava/lang/StringBuilder;

    invoke-direct {v1}, Ljava/lang/StringBuilder;-><init>()V

    const-string v3, "app schedule -> "

    invoke-virtual {v1, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object v1

    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    move-result-object v1

    const-string v3, " alarms"

    invoke-virtual {v1, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v1

    invoke-static {v0, v1}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I
    :try_end_3
    .catch Ljava/lang/Exception; {:try_start_3 .. :try_end_3} :catch_0
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 453
    monitor-exit v21

    return v2

    .line 454
    :catch_0
    move-exception v0

    goto :goto_c

    :catch_1
    move-exception v0

    move-object/from16 v21, v12

    .line 455
    :goto_c
    :try_start_4
    const-string v1, "Waislamah"

    const-string v2, "bad schedule from app"

    invoke-static {v1, v2, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_0

    .line 456
    monitor-exit v21

    const/4 v1, 0x0

    return v1

    .line 361
    :catchall_0
    move-exception v0

    goto :goto_e

    .line 363
    :cond_13
    move-object/from16 v21, v12

    .line 364
    :goto_d
    monitor-exit v21

    const/4 v1, 0x0

    return v1

    .line 361
    :catchall_1
    move-exception v0

    move-object/from16 v21, v12

    :goto_e
    monitor-exit v21

    throw v0
.end method

.method static schedulePrealert(Landroid/content/Context;Landroid/app/AlarmManager;JIILjava/lang/String;Ljava/lang/String;Ljava/lang/String;J)V
    .locals 4

    .line 201
    if-gtz p4, :cond_0

    .line 202
    return-void

    .line 204
    :cond_0
    int-to-long v0, p4

    const-wide/32 v2, 0xea60

    mul-long/2addr v0, v2

    sub-long/2addr p2, v0

    .line 205
    const-wide/16 v0, 0x7d0

    add-long/2addr p9, v0

    cmp-long p9, p2, p9

    if-gtz p9, :cond_1

    .line 206
    return-void

    .line 208
    :cond_1
    new-instance p9, Landroid/content/Intent;

    const-class p10, Lcom/waislamah/app/AlarmReceiver;

    invoke-direct {p9, p0, p10}, Landroid/content/Intent;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    .line 209
    const-string p10, "com.waislamah.app.PRAYER_ALARM"

    invoke-virtual {p9, p10}, Landroid/content/Intent;->setAction(Ljava/lang/String;)Landroid/content/Intent;

    .line 210
    const-string p10, "prayer"

    invoke-virtual {p9, p10, p6}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 211
    const-string p6, "label"

    invoke-virtual {p9, p6, p7}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 212
    const-string p6, "time"

    invoke-virtual {p9, p6, p8}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 213
    const-string p6, "sound"

    const-string p7, "none"

    invoke-virtual {p9, p6, p7}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 214
    const-string p6, "prealert"

    invoke-virtual {p9, p6, p4}, Landroid/content/Intent;->putExtra(Ljava/lang/String;I)Landroid/content/Intent;

    .line 215
    const/high16 p4, 0xc000000

    invoke-static {p0, p5, p9, p4}, Landroid/app/PendingIntent;->getBroadcast(Landroid/content/Context;ILandroid/content/Intent;I)Landroid/app/PendingIntent;

    move-result-object p4

    .line 217
    invoke-static {p0, p1, p2, p3, p4}, Lcom/waislamah/app/PrayerScheduler;->setAlarm(Landroid/content/Context;Landroid/app/AlarmManager;JLandroid/app/PendingIntent;)V

    .line 218
    return-void
.end method

.method static scheduleRefresh(Landroid/content/Context;)V
    .locals 7

    .line 177
    const-string v0, "alarm"

    invoke-virtual {p0, v0}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    move-result-object v0

    check-cast v0, Landroid/app/AlarmManager;

    .line 178
    if-nez v0, :cond_0

    .line 179
    return-void

    .line 181
    :cond_0
    sget-object v1, Lcom/waislamah/app/PrayerScheduler;->TZ:Ljava/util/TimeZone;

    invoke-static {v1}, Ljava/util/Calendar;->getInstance(Ljava/util/TimeZone;)Ljava/util/Calendar;

    move-result-object v1

    .line 182
    const/4 v2, 0x1

    const/4 v3, 0x5

    invoke-virtual {v1, v3, v2}, Ljava/util/Calendar;->add(II)V

    .line 183
    const/16 v2, 0xb

    const/4 v4, 0x0

    invoke-virtual {v1, v2, v4}, Ljava/util/Calendar;->set(II)V

    .line 184
    const/16 v2, 0xc

    invoke-virtual {v1, v2, v3}, Ljava/util/Calendar;->set(II)V

    .line 185
    const/16 v2, 0xd

    invoke-virtual {v1, v2, v4}, Ljava/util/Calendar;->set(II)V

    .line 186
    const/16 v2, 0xe

    invoke-virtual {v1, v2, v4}, Ljava/util/Calendar;->set(II)V

    .line 187
    invoke-virtual {v1}, Ljava/util/Calendar;->getTimeInMillis()J

    move-result-wide v1

    .line 188
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    move-result-wide v3

    const-wide/32 v5, 0xea60

    add-long/2addr v3, v5

    cmp-long v3, v1, v3

    if-gtz v3, :cond_1

    .line 189
    const-wide/32 v3, 0x5265c00

    add-long/2addr v1, v3

    .line 191
    :cond_1
    new-instance v3, Landroid/content/Intent;

    const-class v4, Lcom/waislamah/app/AlarmReceiver;

    invoke-direct {v3, p0, v4}, Landroid/content/Intent;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    .line 192
    const-string v4, "com.waislamah.app.PRAYER_REFRESH"

    invoke-virtual {v3, v4}, Landroid/content/Intent;->setAction(Ljava/lang/String;)Landroid/content/Intent;

    .line 193
    const/16 v4, 0x384

    const/high16 v5, 0xc000000

    invoke-static {p0, v4, v3, v5}, Landroid/app/PendingIntent;->getBroadcast(Landroid/content/Context;ILandroid/content/Intent;I)Landroid/app/PendingIntent;

    move-result-object v3

    .line 195
    invoke-static {p0, v0, v1, v2, v3}, Lcom/waislamah/app/PrayerScheduler;->setAlarm(Landroid/content/Context;Landroid/app/AlarmManager;JLandroid/app/PendingIntent;)V

    .line 196
    return-void
.end method

.method static setAlarm(Landroid/content/Context;Landroid/app/AlarmManager;JLandroid/app/PendingIntent;)V
    .locals 4

    .line 85
    const-string v0, "Waislamah"

    :try_start_0
    invoke-static {p1}, Lcom/waislamah/app/PrayerScheduler;->canExact(Landroid/app/AlarmManager;)Z

    move-result v1

    if-eqz v1, :cond_0

    .line 86
    new-instance v1, Landroid/content/Intent;

    const-class v2, Lcom/waislamah/app/MainActivity;

    invoke-direct {v1, p0, v2}, Landroid/content/Intent;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    .line 87
    const/high16 v2, 0x14000000

    invoke-virtual {v1, v2}, Landroid/content/Intent;->setFlags(I)Landroid/content/Intent;

    .line 88
    const/16 v2, 0x385

    const/high16 v3, 0xc000000

    invoke-static {p0, v2, v1, v3}, Landroid/app/PendingIntent;->getActivity(Landroid/content/Context;ILandroid/content/Intent;I)Landroid/app/PendingIntent;

    move-result-object p0

    .line 90
    new-instance v1, Landroid/app/AlarmManager$AlarmClockInfo;

    invoke-direct {v1, p2, p3, p0}, Landroid/app/AlarmManager$AlarmClockInfo;-><init>(JLandroid/app/PendingIntent;)V

    invoke-virtual {p1, v1, p4}, Landroid/app/AlarmManager;->setAlarmClock(Landroid/app/AlarmManager$AlarmClockInfo;Landroid/app/PendingIntent;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 91
    return-void

    .line 95
    :cond_0
    goto :goto_0

    .line 93
    :catch_0
    move-exception p0

    .line 94
    const-string v1, "setAlarmClock refused, trying exact"

    invoke-static {v0, v1, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 97
    :goto_0
    const/4 p0, 0x0

    :try_start_1
    invoke-virtual {p1, p0, p2, p3, p4}, Landroid/app/AlarmManager;->setExactAndAllowWhileIdle(IJLandroid/app/PendingIntent;)V
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_1

    .line 98
    return-void

    .line 99
    :catch_1
    move-exception v1

    .line 100
    const-string v2, "setExactAndAllowWhileIdle refused"

    invoke-static {v0, v2, v1}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 103
    :try_start_2
    invoke-virtual {p1, p0, p2, p3, p4}, Landroid/app/AlarmManager;->setAndAllowWhileIdle(IJLandroid/app/PendingIntent;)V
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_2

    .line 106
    goto :goto_1

    .line 104
    :catch_2
    move-exception p0

    .line 105
    const-string p1, "alarm failed"

    invoke-static {v0, p1, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 107
    :goto_1
    return-void
.end method

.method static soundFor(Lorg/json/JSONObject;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    .locals 1

    .line 221
    if-nez p0, :cond_0

    .line 222
    return-object p2

    .line 224
    :cond_0
    const-string v0, ""

    invoke-virtual {p0, p1, v0}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object p0

    .line 225
    invoke-virtual {p0}, Ljava/lang/String;->length()I

    move-result p1

    if-nez p1, :cond_1

    goto :goto_0

    :cond_1
    move-object p2, p0

    :goto_0
    return-object p2
.end method
