.class public Lcom/waislamah/app/PrayerWidget;
.super Landroid/appwidget/AppWidgetProvider;
.source "PrayerWidget.java"


# direct methods
.method public constructor <init>()V
    .locals 0

    .line 21
    invoke-direct {p0}, Landroid/appwidget/AppWidgetProvider;-><init>()V

    return-void
.end method

.method private static arabic(Ljava/lang/String;)Ljava/lang/String;
    .locals 5

    .line 105
    const/16 v0, 0xa

    new-array v0, v0, [C

    fill-array-data v0, :array_0

    .line 106
    new-instance v1, Ljava/lang/StringBuilder;

    invoke-virtual {p0}, Ljava/lang/String;->length()I

    move-result v2

    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(I)V

    .line 107
    const/4 v2, 0x0

    :goto_0
    invoke-virtual {p0}, Ljava/lang/String;->length()I

    move-result v3

    if-ge v2, v3, :cond_1

    .line 108
    invoke-virtual {p0, v2}, Ljava/lang/String;->charAt(I)C

    move-result v3

    .line 109
    const/16 v4, 0x30

    if-lt v3, v4, :cond_0

    const/16 v4, 0x39

    if-gt v3, v4, :cond_0

    .line 110
    add-int/lit8 v3, v3, -0x30

    aget-char v3, v0, v3

    invoke-virtual {v1, v3}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    goto :goto_1

    .line 112
    :cond_0
    invoke-virtual {v1, v3}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 107
    :goto_1
    add-int/lit8 v2, v2, 0x1

    goto :goto_0

    .line 115
    :cond_1
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object p0

    return-object p0

    :array_0
    .array-data 2
        0x660s
        0x661s
        0x662s
        0x663s
        0x664s
        0x665s
        0x666s
        0x667s
        0x668s
        0x669s
    .end array-data
.end method

.method private static clock(J)Ljava/lang/String;
    .locals 4

    .line 92
    sget-object v0, Lcom/waislamah/app/PrayerScheduler;->TZ:Ljava/util/TimeZone;

    invoke-static {v0}, Ljava/util/Calendar;->getInstance(Ljava/util/TimeZone;)Ljava/util/Calendar;

    move-result-object v0

    .line 93
    invoke-virtual {v0, p0, p1}, Ljava/util/Calendar;->setTimeInMillis(J)V

    .line 94
    const/16 p0, 0xb

    invoke-virtual {v0, p0}, Ljava/util/Calendar;->get(I)I

    move-result p0

    .line 95
    const/16 p1, 0xc

    invoke-virtual {v0, p1}, Ljava/util/Calendar;->get(I)I

    move-result v0

    .line 96
    rem-int/lit8 v1, p0, 0xc

    .line 97
    if-nez v1, :cond_0

    .line 98
    move v1, p1

    .line 100
    :cond_0
    if-ge p0, p1, :cond_1

    const-string p0, "\u0635"

    goto :goto_0

    :cond_1
    const-string p0, "\u0645"

    .line 101
    :goto_0
    sget-object p1, Ljava/util/Locale;->US:Ljava/util/Locale;

    const/4 v2, 0x2

    new-array v2, v2, [Ljava/lang/Object;

    const/4 v3, 0x0

    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    move-result-object v1

    aput-object v1, v2, v3

    const/4 v1, 0x1

    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    move-result-object v0

    aput-object v0, v2, v1

    const-string v0, "%d:%02d"

    invoke-static {p1, v0, v2}, Ljava/lang/String;->format(Ljava/util/Locale;Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    move-result-object p1

    invoke-static {p1}, Lcom/waislamah/app/PrayerWidget;->arabic(Ljava/lang/String;)Ljava/lang/String;

    move-result-object p1

    new-instance v0, Ljava/lang/StringBuilder;

    invoke-direct {v0}, Ljava/lang/StringBuilder;-><init>()V

    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object p1

    const-string v0, " "

    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object p1

    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object p0

    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object p0

    return-object p0
.end method

.method public static refresh(Landroid/content/Context;)V
    .locals 3

    .line 34
    :try_start_0
    invoke-static {p0}, Landroid/appwidget/AppWidgetManager;->getInstance(Landroid/content/Context;)Landroid/appwidget/AppWidgetManager;

    move-result-object v0

    .line 35
    if-nez v0, :cond_0

    .line 36
    return-void

    .line 38
    :cond_0
    new-instance v1, Landroid/content/ComponentName;

    const-class v2, Lcom/waislamah/app/PrayerWidget;

    invoke-direct {v1, p0, v2}, Landroid/content/ComponentName;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    invoke-virtual {v0, v1}, Landroid/appwidget/AppWidgetManager;->getAppWidgetIds(Landroid/content/ComponentName;)[I

    move-result-object v1

    .line 39
    if-eqz v1, :cond_1

    array-length v2, v1

    if-lez v2, :cond_1

    .line 40
    invoke-static {p0, v0, v1}, Lcom/waislamah/app/PrayerWidget;->render(Landroid/content/Context;Landroid/appwidget/AppWidgetManager;[I)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 44
    :cond_1
    goto :goto_0

    .line 42
    :catch_0
    move-exception p0

    .line 43
    const-string v0, "Waislamah"

    const-string v1, "widget refresh failed"

    invoke-static {v0, v1, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 45
    :goto_0
    return-void
.end method

.method private static render(Landroid/content/Context;Landroid/appwidget/AppWidgetManager;[I)V
    .locals 18

    .line 49
    move-object/from16 v0, p0

    move-object/from16 v1, p2

    const-string v2, "id"

    :try_start_0
    invoke-virtual/range {p0 .. p0}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    move-result-object v3

    .line 50
    invoke-virtual/range {p0 .. p0}, Landroid/content/Context;->getPackageName()Ljava/lang/String;

    move-result-object v4

    .line 51
    const-string v5, "widget_prayer"

    const-string v6, "layout"

    invoke-virtual {v3, v5, v6, v4}, Landroid/content/res/Resources;->getIdentifier(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)I

    move-result v5

    .line 52
    const-string v6, "widget_prayer_root"

    invoke-virtual {v3, v6, v2, v4}, Landroid/content/res/Resources;->getIdentifier(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)I

    move-result v6

    .line 53
    const-string v7, "widget_prayer_title"

    invoke-virtual {v3, v7, v2, v4}, Landroid/content/res/Resources;->getIdentifier(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)I

    move-result v7

    .line 54
    const-string v8, "widget_prayer_name"

    invoke-virtual {v3, v8, v2, v4}, Landroid/content/res/Resources;->getIdentifier(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)I

    move-result v8

    .line 55
    const-string v9, "widget_prayer_time"

    invoke-virtual {v3, v9, v2, v4}, Landroid/content/res/Resources;->getIdentifier(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)I

    move-result v2

    .line 56
    if-eqz v5, :cond_7

    if-eqz v8, :cond_7

    if-nez v2, :cond_0

    goto/16 :goto_2

    .line 60
    :cond_0
    const-string v3, "waislamah"

    const/4 v9, 0x0

    invoke-virtual {v0, v3, v9}, Landroid/content/Context;->getSharedPreferences(Ljava/lang/String;I)Landroid/content/SharedPreferences;

    move-result-object v3

    .line 61
    const-string v10, "next_label"

    const-string v11, ""

    invoke-interface {v3, v10, v11}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object v10

    .line 62
    const-string v11, "next_at"

    const-wide/16 v12, 0x0

    invoke-interface {v3, v11, v12, v13}, Landroid/content/SharedPreferences;->getLong(Ljava/lang/String;J)J

    move-result-wide v14

    .line 63
    cmp-long v3, v14, v12

    if-lez v3, :cond_1

    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    move-result-wide v16

    cmp-long v3, v14, v16

    if-gez v3, :cond_1

    .line 64
    move-wide v14, v12

    .line 67
    :cond_1
    new-instance v3, Landroid/widget/RemoteViews;

    invoke-direct {v3, v4, v5}, Landroid/widget/RemoteViews;-><init>(Ljava/lang/String;I)V

    .line 68
    if-eqz v7, :cond_2

    .line 69
    const-string v4, "\u0648\u0627\u0633\u0644\u0627\u0645\u0627\u0647 \u00b7 \u0627\u0644\u0635\u0644\u0627\u0629 \u0627\u0644\u062c\u0627\u064a\u0629"

    invoke-virtual {v3, v7, v4}, Landroid/widget/RemoteViews;->setTextViewText(ILjava/lang/CharSequence;)V

    .line 71
    :cond_2
    invoke-virtual {v10}, Ljava/lang/String;->length()I

    move-result v4

    if-nez v4, :cond_3

    const-string v10, "\u0627\u0641\u062a\u062d \u0627\u0644\u062a\u0637\u0628\u064a\u0642"

    :cond_3
    invoke-virtual {v3, v8, v10}, Landroid/widget/RemoteViews;->setTextViewText(ILjava/lang/CharSequence;)V

    .line 72
    cmp-long v4, v14, v12

    if-lez v4, :cond_4

    invoke-static {v14, v15}, Lcom/waislamah/app/PrayerWidget;->clock(J)Ljava/lang/String;

    move-result-object v4

    goto :goto_0

    :cond_4
    const-string v4, "\u062d\u062f\u0651\u062f \u0645\u0648\u0642\u0639\u0643"

    :goto_0
    invoke-virtual {v3, v2, v4}, Landroid/widget/RemoteViews;->setTextViewText(ILjava/lang/CharSequence;)V

    .line 74
    if-eqz v6, :cond_5

    .line 75
    new-instance v2, Landroid/content/Intent;

    const-class v4, Lcom/waislamah/app/MainActivity;

    invoke-direct {v2, v0, v4}, Landroid/content/Intent;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    .line 76
    const/high16 v4, 0x14000000

    invoke-virtual {v2, v4}, Landroid/content/Intent;->setFlags(I)Landroid/content/Intent;

    .line 77
    const-string v4, "route"

    const-string v5, "#/prayers"

    invoke-virtual {v2, v4, v5}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 78
    const/16 v4, 0x3a2

    const/high16 v5, 0xc000000

    invoke-static {v0, v4, v2, v5}, Landroid/app/PendingIntent;->getActivity(Landroid/content/Context;ILandroid/content/Intent;I)Landroid/app/PendingIntent;

    move-result-object v0

    .line 80
    invoke-virtual {v3, v6, v0}, Landroid/widget/RemoteViews;->setOnClickPendingIntent(ILandroid/app/PendingIntent;)V

    .line 83
    :cond_5
    array-length v0, v1

    :goto_1
    if-ge v9, v0, :cond_6

    aget v2, v1, v9

    .line 84
    move-object/from16 v4, p1

    invoke-virtual {v4, v2, v3}, Landroid/appwidget/AppWidgetManager;->updateAppWidget(ILandroid/widget/RemoteViews;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 83
    add-int/lit8 v9, v9, 0x1

    goto :goto_1

    .line 88
    :cond_6
    goto :goto_3

    .line 57
    :cond_7
    :goto_2
    return-void

    .line 86
    :catch_0
    move-exception v0

    .line 87
    const-string v1, "Waislamah"

    const-string v2, "widget render failed"

    invoke-static {v1, v2, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 89
    :goto_3
    return-void
.end method


# virtual methods
.method public onEnabled(Landroid/content/Context;)V
    .locals 0

    .line 29
    invoke-static {p1}, Lcom/waislamah/app/PrayerWidget;->refresh(Landroid/content/Context;)V

    .line 30
    return-void
.end method

.method public onUpdate(Landroid/content/Context;Landroid/appwidget/AppWidgetManager;[I)V
    .locals 0

    .line 24
    invoke-static {p1, p2, p3}, Lcom/waislamah/app/PrayerWidget;->render(Landroid/content/Context;Landroid/appwidget/AppWidgetManager;[I)V

    .line 25
    return-void
.end method
