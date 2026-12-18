.class Lcom/waislamah/app/AdhanService$4;
.super Ljava/lang/Object;
.source "AdhanService.java"

# interfaces
.implements Ljava/lang/Runnable;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/waislamah/app/AdhanService;->startTicker()V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x0
    name = null
.end annotation


# instance fields
.field final synthetic this$0:Lcom/waislamah/app/AdhanService;


# direct methods
.method constructor <init>(Lcom/waislamah/app/AdhanService;)V
    .locals 0

    .line 121
    iput-object p1, p0, Lcom/waislamah/app/AdhanService$4;->this$0:Lcom/waislamah/app/AdhanService;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method


# virtual methods
.method public run()V
    .locals 3

    .line 124
    iget-object v0, p0, Lcom/waislamah/app/AdhanService$4;->this$0:Lcom/waislamah/app/AdhanService;

    invoke-static {v0}, Lcom/waislamah/app/AdhanService;->-$$Nest$msavePosition(Lcom/waislamah/app/AdhanService;)V

    .line 125
    iget-object v0, p0, Lcom/waislamah/app/AdhanService$4;->this$0:Lcom/waislamah/app/AdhanService;

    invoke-static {v0}, Lcom/waislamah/app/AdhanService;->-$$Nest$fgethandler(Lcom/waislamah/app/AdhanService;)Landroid/os/Handler;

    move-result-object v0

    if-eqz v0, :cond_0

    .line 126
    iget-object v0, p0, Lcom/waislamah/app/AdhanService$4;->this$0:Lcom/waislamah/app/AdhanService;

    invoke-static {v0}, Lcom/waislamah/app/AdhanService;->-$$Nest$fgethandler(Lcom/waislamah/app/AdhanService;)Landroid/os/Handler;

    move-result-object v0

    const-wide/16 v1, 0x3e8

    invoke-virtual {v0, p0, v1, v2}, Landroid/os/Handler;->postDelayed(Ljava/lang/Runnable;J)Z

    .line 128
    :cond_0
    return-void
.end method
