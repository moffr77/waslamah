.class public final Lcom/waislamah/app/Cities$City;
.super Ljava/lang/Object;
.source "Cities.java"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/waislamah/app/Cities;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "City"
.end annotation


# instance fields
.field public final id:Ljava/lang/String;

.field public final lat:D

.field public final lng:D

.field public final name:Ljava/lang/String;


# direct methods
.method constructor <init>(Ljava/lang/String;Ljava/lang/String;DD)V
    .locals 0

    .line 9
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 10
    iput-object p1, p0, Lcom/waislamah/app/Cities$City;->id:Ljava/lang/String;

    iput-object p2, p0, Lcom/waislamah/app/Cities$City;->name:Ljava/lang/String;

    iput-wide p3, p0, Lcom/waislamah/app/Cities$City;->lat:D

    iput-wide p5, p0, Lcom/waislamah/app/Cities$City;->lng:D

    .line 11
    return-void
.end method
