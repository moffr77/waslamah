.class public final Lcom/waislamah/app/PrayerCalc$Times;
.super Ljava/lang/Object;
.source "PrayerCalc.java"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/waislamah/app/PrayerCalc;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "Times"
.end annotation


# instance fields
.field public asr:Ljava/lang/String;

.field public dhuhr:Ljava/lang/String;

.field public fajr:Ljava/lang/String;

.field public isha:Ljava/lang/String;

.field public maghrib:Ljava/lang/String;

.field public minutes:[I

.field public sunrise:Ljava/lang/String;


# direct methods
.method public constructor <init>()V
    .locals 1

    .line 15
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 21
    const/4 v0, 0x5

    new-array v0, v0, [I

    iput-object v0, p0, Lcom/waislamah/app/PrayerCalc$Times;->minutes:[I

    return-void
.end method
