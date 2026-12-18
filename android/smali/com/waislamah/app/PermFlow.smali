.class public final Lcom/waislamah/app/PermFlow;
.super Ljava/lang/Object;
.source "PermFlow.java"


# static fields
.field static final MAX_NOTIFICATION_ASKS:I = 0x2


# direct methods
.method private constructor <init>()V
    .locals 0

    .line 8
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public static scheduleWorthAskingFor(I)Z
    .locals 0

    .line 22
    if-lez p0, :cond_0

    const/4 p0, 0x1

    goto :goto_0

    :cond_0
    const/4 p0, 0x0

    :goto_0
    return p0
.end method

.method public static shouldAskNotifications(IZI)Z
    .locals 1

    .line 12
    const/16 v0, 0x21

    if-lt p0, v0, :cond_0

    if-nez p1, :cond_0

    const/4 p0, 0x2

    if-ge p2, p0, :cond_0

    const/4 p0, 0x1

    goto :goto_0

    :cond_0
    const/4 p0, 0x0

    :goto_0
    return p0
.end method

.method public static shouldOpenExactAlarmSettings(IZZ)Z
    .locals 1

    .line 17
    const/16 v0, 0x1f

    if-lt p0, v0, :cond_0

    if-nez p1, :cond_0

    if-nez p2, :cond_0

    const/4 p0, 0x1

    goto :goto_0

    :cond_0
    const/4 p0, 0x0

    :goto_0
    return p0
.end method
