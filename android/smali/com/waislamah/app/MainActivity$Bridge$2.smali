.class Lcom/waislamah/app/MainActivity$Bridge$2;
.super Ljava/lang/Object;
.source "MainActivity.java"

# interfaces
.implements Ljava/lang/Runnable;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/waislamah/app/MainActivity$Bridge;->setReminders(Ljava/lang/String;)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x0
    name = null
.end annotation


# instance fields
.field final synthetic this$1:Lcom/waislamah/app/MainActivity$Bridge;


# direct methods
.method constructor <init>(Lcom/waislamah/app/MainActivity$Bridge;)V
    .locals 0

    .line 427
    iput-object p1, p0, Lcom/waislamah/app/MainActivity$Bridge$2;->this$1:Lcom/waislamah/app/MainActivity$Bridge;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method


# virtual methods
.method public run()V
    .locals 1

    .line 429
    iget-object v0, p0, Lcom/waislamah/app/MainActivity$Bridge$2;->this$1:Lcom/waislamah/app/MainActivity$Bridge;

    iget-object v0, v0, Lcom/waislamah/app/MainActivity$Bridge;->this$0:Lcom/waislamah/app/MainActivity;

    invoke-static {v0}, Lcom/waislamah/app/MainActivity;->access$900(Lcom/waislamah/app/MainActivity;)V

    .line 430
    return-void
.end method
