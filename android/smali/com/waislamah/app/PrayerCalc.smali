.class public final Lcom/waislamah/app/PrayerCalc;
.super Ljava/lang/Object;
.source "PrayerCalc.java"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/waislamah/app/PrayerCalc$Times;
    }
.end annotation


# static fields
.field private static final D:D = 0.017453292519943295

.field private static final R:D = 57.29577951308232


# direct methods
.method public constructor <init>()V
    .locals 0

    .line 11
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method private static acos(D)D
    .locals 2

    .line 25
    invoke-static {p0, p1}, Ljava/lang/Math;->acos(D)D

    move-result-wide p0

    const-wide v0, 0x404ca5dc1a63c1f8L    # 57.29577951308232

    mul-double/2addr p0, v0

    return-wide p0
.end method

.method private static acot(D)D
    .locals 2

    .line 26
    const-wide/high16 v0, 0x3ff0000000000000L    # 1.0

    div-double/2addr v0, p0

    invoke-static {v0, v1}, Ljava/lang/Math;->atan(D)D

    move-result-wide p0

    const-wide v0, 0x404ca5dc1a63c1f8L    # 57.29577951308232

    mul-double/2addr p0, v0

    return-wide p0
.end method

.method private static angleTime(DDDDZ)D
    .locals 4

    .line 52
    invoke-static {p0, p1}, Lcom/waislamah/app/PrayerCalc;->sin(D)D

    move-result-wide p0

    neg-double p0, p0

    invoke-static {p4, p5}, Lcom/waislamah/app/PrayerCalc;->sin(D)D

    move-result-wide v0

    invoke-static {p2, p3}, Lcom/waislamah/app/PrayerCalc;->sin(D)D

    move-result-wide v2

    mul-double/2addr v0, v2

    sub-double/2addr p0, v0

    invoke-static {p4, p5}, Lcom/waislamah/app/PrayerCalc;->cos(D)D

    move-result-wide p4

    invoke-static {p2, p3}, Lcom/waislamah/app/PrayerCalc;->cos(D)D

    move-result-wide p2

    mul-double/2addr p4, p2

    div-double/2addr p0, p4

    .line 53
    const-wide/high16 p2, 0x3ff0000000000000L    # 1.0

    cmpl-double p4, p0, p2

    if-lez p4, :cond_0

    move-wide p0, p2

    .line 54
    :cond_0
    const-wide/high16 p2, -0x4010000000000000L    # -1.0

    cmpg-double p4, p0, p2

    if-gez p4, :cond_1

    move-wide p0, p2

    .line 55
    :cond_1
    invoke-static {p0, p1}, Lcom/waislamah/app/PrayerCalc;->acos(D)D

    move-result-wide p0

    const-wide p2, 0x3fb1111111111111L    # 0.06666666666666667

    mul-double/2addr p0, p2

    .line 56
    if-eqz p8, :cond_2

    sub-double/2addr p6, p0

    goto :goto_0

    :cond_2
    add-double/2addr p6, p0

    :goto_0
    return-wide p6
.end method

.method private static asin(D)D
    .locals 2

    .line 27
    invoke-static {p0, p1}, Ljava/lang/Math;->asin(D)D

    move-result-wide p0

    const-wide v0, 0x404ca5dc1a63c1f8L    # 57.29577951308232

    mul-double/2addr p0, v0

    return-wide p0
.end method

.method private static atan2(DD)D
    .locals 0

    .line 28
    invoke-static {p0, p1, p2, p3}, Ljava/lang/Math;->atan2(DD)D

    move-result-wide p0

    const-wide p2, 0x404ca5dc1a63c1f8L    # 57.29577951308232

    mul-double/2addr p0, p2

    return-wide p0
.end method

.method private static cos(D)D
    .locals 2

    .line 29
    const-wide v0, 0x3f91df46a2529d39L    # 0.017453292519943295

    mul-double/2addr p0, v0

    invoke-static {p0, p1}, Ljava/lang/Math;->cos(D)D

    move-result-wide p0

    return-wide p0
.end method

.method private static fix24(D)D
    .locals 2

    .line 33
    const-wide/high16 v0, 0x4038000000000000L    # 24.0

    rem-double/2addr p0, v0

    add-double/2addr p0, v0

    rem-double/2addr p0, v0

    return-wide p0
.end method

.method private static fix360(D)D
    .locals 2

    .line 34
    const-wide v0, 0x4076800000000000L    # 360.0

    rem-double/2addr p0, v0

    add-double/2addr p0, v0

    rem-double/2addr p0, v0

    return-wide p0
.end method

.method private static hhmm(I)Ljava/lang/String;
    .locals 4

    .line 37
    div-int/lit8 v0, p0, 0x3c

    .line 38
    rem-int/lit8 p0, p0, 0x3c

    .line 39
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

.method static julian(III)D
    .locals 6

    .line 43
    const/4 v0, 0x2

    if-gt p1, v0, :cond_0

    .line 44
    add-int/lit8 p0, p0, -0x1

    .line 45
    add-int/lit8 p1, p1, 0xc

    .line 47
    :cond_0
    int-to-double v0, p0

    const-wide/high16 v2, 0x4059000000000000L    # 100.0

    div-double/2addr v0, v2

    invoke-static {v0, v1}, Ljava/lang/Math;->floor(D)D

    move-result-wide v0

    .line 48
    add-int/lit16 p0, p0, 0x126c

    int-to-double v2, p0

    const-wide v4, 0x4076d40000000000L    # 365.25

    mul-double/2addr v2, v4

    invoke-static {v2, v3}, Ljava/lang/Math;->floor(D)D

    move-result-wide v2

    add-int/lit8 p1, p1, 0x1

    int-to-double p0, p1

    const-wide v4, 0x403e99a027525461L    # 30.6001

    mul-double/2addr p0, v4

    invoke-static {p0, p1}, Ljava/lang/Math;->floor(D)D

    move-result-wide p0

    add-double/2addr v2, p0

    int-to-double p0, p2

    add-double/2addr v2, p0

    const-wide/high16 p0, 0x4000000000000000L    # 2.0

    sub-double/2addr p0, v0

    const-wide/high16 v4, 0x4010000000000000L    # 4.0

    div-double/2addr v0, v4

    invoke-static {v0, v1}, Ljava/lang/Math;->floor(D)D

    move-result-wide v0

    add-double/2addr p0, v0

    add-double/2addr v2, p0

    const-wide p0, 0x4097d20000000000L    # 1524.5

    sub-double/2addr v2, p0

    return-wide v2
.end method

.method private static local(DIZ)I
    .locals 2

    .line 65
    invoke-static {p0, p1}, Lcom/waislamah/app/PrayerCalc;->fix24(D)D

    move-result-wide p0

    const-wide v0, 0x40ed4c0000000000L    # 60000.0

    mul-double/2addr p0, v0

    invoke-static {p0, p1}, Ljava/lang/Math;->round(D)J

    move-result-wide p0

    long-to-double p0, p0

    const-wide v0, 0x408f400000000000L    # 1000.0

    div-double/2addr p0, v0

    .line 66
    if-eqz p3, :cond_0

    invoke-static {p0, p1}, Ljava/lang/Math;->ceil(D)D

    move-result-wide p0

    double-to-int p0, p0

    goto :goto_0

    :cond_0
    invoke-static {p0, p1}, Ljava/lang/Math;->round(D)J

    move-result-wide p0

    long-to-int p0, p0

    .line 67
    :goto_0
    add-int/2addr p0, p2

    .line 68
    if-gez p0, :cond_1

    add-int/lit16 p0, p0, 0x5a0

    .line 69
    :cond_1
    const/16 p1, 0x5a0

    if-lt p0, p1, :cond_2

    add-int/lit16 p0, p0, -0x5a0

    :cond_2
    return p0
.end method

.method private static sin(D)D
    .locals 2

    .line 30
    const-wide v0, 0x3f91df46a2529d39L    # 0.017453292519943295

    mul-double/2addr p0, v0

    invoke-static {p0, p1}, Ljava/lang/Math;->sin(D)D

    move-result-wide p0

    return-wide p0
.end method

.method private static tan(D)D
    .locals 2

    .line 31
    const-wide v0, 0x3f91df46a2529d39L    # 0.017453292519943295

    mul-double/2addr p0, v0

    invoke-static {p0, p1}, Ljava/lang/Math;->tan(D)D

    move-result-wide p0

    return-wide p0
.end method


# virtual methods
.method public compute(IIIDDDDIDLjava/util/TimeZone;)Lcom/waislamah/app/PrayerCalc$Times;
    .locals 20

    .line 84
    move/from16 v0, p12

    invoke-static/range {p1 .. p3}, Lcom/waislamah/app/PrayerCalc;->julian(III)D

    move-result-wide v1

    const-wide v3, 0x4076800000000000L    # 360.0

    div-double v3, p6, v3

    sub-double/2addr v1, v3

    const-wide v3, 0x4142b42c80000000L    # 2451545.0

    sub-double/2addr v1, v3

    .line 85
    const-wide v3, 0x3fef8a099930e901L    # 0.98560028

    mul-double/2addr v3, v1

    const-wide v5, 0x40765876c8b43958L    # 357.529

    add-double/2addr v3, v5

    invoke-static {v3, v4}, Lcom/waislamah/app/PrayerCalc;->fix360(D)D

    move-result-wide v3

    .line 86
    const-wide v5, 0x3fef8a6c5512d6f2L    # 0.98564736

    mul-double/2addr v5, v1

    const-wide v7, 0x4071875810624dd3L    # 280.459

    add-double/2addr v5, v7

    invoke-static {v5, v6}, Lcom/waislamah/app/PrayerCalc;->fix360(D)D

    move-result-wide v5

    .line 87
    invoke-static {v3, v4}, Lcom/waislamah/app/PrayerCalc;->sin(D)D

    move-result-wide v7

    const-wide v9, 0x3ffea3d70a3d70a4L    # 1.915

    mul-double/2addr v7, v9

    add-double/2addr v7, v5

    const-wide/high16 v9, 0x4000000000000000L    # 2.0

    mul-double/2addr v3, v9

    invoke-static {v3, v4}, Lcom/waislamah/app/PrayerCalc;->sin(D)D

    move-result-wide v3

    const-wide v9, 0x3f947ae147ae147bL    # 0.02

    mul-double/2addr v3, v9

    add-double/2addr v7, v3

    invoke-static {v7, v8}, Lcom/waislamah/app/PrayerCalc;->fix360(D)D

    move-result-wide v3

    .line 88
    const-wide v7, 0x3e9828c0be769dc1L    # 3.6E-7

    mul-double/2addr v1, v7

    const-wide v7, 0x403770624dd2f1aaL    # 23.439

    sub-double/2addr v7, v1

    .line 89
    invoke-static {v7, v8}, Lcom/waislamah/app/PrayerCalc;->sin(D)D

    move-result-wide v1

    invoke-static {v3, v4}, Lcom/waislamah/app/PrayerCalc;->sin(D)D

    move-result-wide v9

    mul-double/2addr v1, v9

    invoke-static {v1, v2}, Lcom/waislamah/app/PrayerCalc;->asin(D)D

    move-result-wide v1

    .line 90
    const-wide/high16 v9, 0x402e000000000000L    # 15.0

    div-double/2addr v5, v9

    invoke-static {v7, v8}, Lcom/waislamah/app/PrayerCalc;->cos(D)D

    move-result-wide v7

    invoke-static {v3, v4}, Lcom/waislamah/app/PrayerCalc;->sin(D)D

    move-result-wide v11

    mul-double/2addr v7, v11

    invoke-static {v3, v4}, Lcom/waislamah/app/PrayerCalc;->cos(D)D

    move-result-wide v3

    invoke-static {v7, v8, v3, v4}, Lcom/waislamah/app/PrayerCalc;->atan2(DD)D

    move-result-wide v3

    div-double/2addr v3, v9

    invoke-static {v3, v4}, Lcom/waislamah/app/PrayerCalc;->fix24(D)D

    move-result-wide v3

    sub-double/2addr v5, v3

    const-wide/high16 v3, 0x4028000000000000L    # 12.0

    sub-double/2addr v3, v5

    div-double v5, p6, v9

    sub-double/2addr v3, v5

    .line 91
    sub-double v5, p4, v1

    invoke-static {v5, v6}, Ljava/lang/Math;->abs(D)D

    move-result-wide v5

    invoke-static {v5, v6}, Lcom/waislamah/app/PrayerCalc;->tan(D)D

    move-result-wide v5

    add-double v5, p13, v5

    invoke-static {v5, v6}, Lcom/waislamah/app/PrayerCalc;->acot(D)D

    move-result-wide v5

    neg-double v5, v5

    .line 93
    const/16 v17, 0x1

    move-wide/from16 v9, p8

    move-wide/from16 v11, p4

    move-wide v13, v1

    move-wide v15, v3

    invoke-static/range {v9 .. v17}, Lcom/waislamah/app/PrayerCalc;->angleTime(DDDDZ)D

    move-result-wide v7

    .line 94
    const-wide v9, 0x3feaa7ef9db22d0eL    # 0.833

    invoke-static/range {v9 .. v17}, Lcom/waislamah/app/PrayerCalc;->angleTime(DDDDZ)D

    move-result-wide v13

    .line 95
    const/16 v17, 0x0

    move-wide v9, v5

    move-wide v5, v13

    move-wide v13, v1

    invoke-static/range {v9 .. v17}, Lcom/waislamah/app/PrayerCalc;->angleTime(DDDDZ)D

    move-result-wide v13

    .line 96
    const-wide v9, 0x3feaa7ef9db22d0eL    # 0.833

    move-wide/from16 v18, v13

    move-wide v13, v1

    invoke-static/range {v9 .. v17}, Lcom/waislamah/app/PrayerCalc;->angleTime(DDDDZ)D

    move-result-wide v9

    .line 97
    if-lez v0, :cond_0

    int-to-double v0, v0

    const-wide/high16 v11, 0x404e000000000000L    # 60.0

    div-double/2addr v0, v11

    add-double/2addr v0, v9

    goto :goto_0

    :cond_0
    const/4 v0, 0x0

    move-wide/from16 p6, p10

    move-wide/from16 p8, p4

    move-wide/from16 p10, v1

    move-wide/from16 p12, v3

    move/from16 p14, v0

    invoke-static/range {p6 .. p14}, Lcom/waislamah/app/PrayerCalc;->angleTime(DDDDZ)D

    move-result-wide v0

    .line 99
    :goto_0
    invoke-static/range {p15 .. p15}, Ljava/util/Calendar;->getInstance(Ljava/util/TimeZone;)Ljava/util/Calendar;

    move-result-object v2

    .line 100
    const/4 v11, 0x1

    add-int/lit8 v12, p2, -0x1

    const/16 v13, 0xc

    const/4 v14, 0x0

    const/4 v15, 0x0

    move-object/from16 p4, v2

    move/from16 p5, p1

    move/from16 p6, v12

    move/from16 p7, p3

    move/from16 p8, v13

    move/from16 p9, v14

    move/from16 p10, v15

    invoke-virtual/range {p4 .. p10}, Ljava/util/Calendar;->set(IIIIII)V

    .line 101
    const/16 v12, 0xe

    const/4 v13, 0x0

    invoke-virtual {v2, v12, v13}, Ljava/util/Calendar;->set(II)V

    .line 102
    invoke-virtual {v2}, Ljava/util/Calendar;->getTimeInMillis()J

    move-result-wide v14

    move-object/from16 v2, p15

    invoke-virtual {v2, v14, v15}, Ljava/util/TimeZone;->getOffset(J)I

    move-result v2

    const v12, 0xea60

    div-int/2addr v2, v12

    .line 104
    invoke-static {v7, v8, v2, v13}, Lcom/waislamah/app/PrayerCalc;->local(DIZ)I

    move-result v7

    .line 105
    invoke-static {v5, v6, v2, v13}, Lcom/waislamah/app/PrayerCalc;->local(DIZ)I

    move-result v5

    .line 106
    invoke-static {v3, v4, v2, v11}, Lcom/waislamah/app/PrayerCalc;->local(DIZ)I

    move-result v3

    .line 107
    move-wide/from16 v14, v18

    invoke-static {v14, v15, v2, v11}, Lcom/waislamah/app/PrayerCalc;->local(DIZ)I

    move-result v4

    .line 108
    invoke-static {v9, v10, v2, v13}, Lcom/waislamah/app/PrayerCalc;->local(DIZ)I

    move-result v6

    .line 109
    invoke-static {v0, v1, v2, v13}, Lcom/waislamah/app/PrayerCalc;->local(DIZ)I

    move-result v0

    .line 111
    new-instance v1, Lcom/waislamah/app/PrayerCalc$Times;

    invoke-direct {v1}, Lcom/waislamah/app/PrayerCalc$Times;-><init>()V

    .line 112
    invoke-static {v7}, Lcom/waislamah/app/PrayerCalc;->hhmm(I)Ljava/lang/String;

    move-result-object v2

    iput-object v2, v1, Lcom/waislamah/app/PrayerCalc$Times;->fajr:Ljava/lang/String;

    .line 113
    invoke-static {v5}, Lcom/waislamah/app/PrayerCalc;->hhmm(I)Ljava/lang/String;

    move-result-object v2

    iput-object v2, v1, Lcom/waislamah/app/PrayerCalc$Times;->sunrise:Ljava/lang/String;

    .line 114
    invoke-static {v3}, Lcom/waislamah/app/PrayerCalc;->hhmm(I)Ljava/lang/String;

    move-result-object v2

    iput-object v2, v1, Lcom/waislamah/app/PrayerCalc$Times;->dhuhr:Ljava/lang/String;

    .line 115
    invoke-static {v4}, Lcom/waislamah/app/PrayerCalc;->hhmm(I)Ljava/lang/String;

    move-result-object v2

    iput-object v2, v1, Lcom/waislamah/app/PrayerCalc$Times;->asr:Ljava/lang/String;

    .line 116
    invoke-static {v6}, Lcom/waislamah/app/PrayerCalc;->hhmm(I)Ljava/lang/String;

    move-result-object v2

    iput-object v2, v1, Lcom/waislamah/app/PrayerCalc$Times;->maghrib:Ljava/lang/String;

    .line 117
    invoke-static {v0}, Lcom/waislamah/app/PrayerCalc;->hhmm(I)Ljava/lang/String;

    move-result-object v2

    iput-object v2, v1, Lcom/waislamah/app/PrayerCalc$Times;->isha:Ljava/lang/String;

    .line 118
    iget-object v2, v1, Lcom/waislamah/app/PrayerCalc$Times;->minutes:[I

    aput v7, v2, v13

    .line 119
    iget-object v2, v1, Lcom/waislamah/app/PrayerCalc$Times;->minutes:[I

    aput v3, v2, v11

    .line 120
    iget-object v2, v1, Lcom/waislamah/app/PrayerCalc$Times;->minutes:[I

    const/4 v3, 0x2

    aput v4, v2, v3

    .line 121
    iget-object v2, v1, Lcom/waislamah/app/PrayerCalc$Times;->minutes:[I

    const/4 v3, 0x3

    aput v6, v2, v3

    .line 122
    iget-object v2, v1, Lcom/waislamah/app/PrayerCalc$Times;->minutes:[I

    const/4 v3, 0x4

    aput v0, v2, v3

    .line 123
    return-object v1
.end method
