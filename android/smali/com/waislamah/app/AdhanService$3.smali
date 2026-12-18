.class Lcom/waislamah/app/AdhanService$3;
.super Ljava/lang/Object;
.source "AdhanService.java"

# interfaces
.implements Ljava/lang/Runnable;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/waislamah/app/AdhanService;->play(ZLjava/lang/String;)V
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

    .line 81
    iput-object p1, p0, Lcom/waislamah/app/AdhanService$3;->this$0:Lcom/waislamah/app/AdhanService;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method


# virtual methods
.method public run()V
    .locals 1

    .line 84
    iget-object v0, p0, Lcom/waislamah/app/AdhanService$3;->this$0:Lcom/waislamah/app/AdhanService;

    invoke-virtual {v0}, Lcom/waislamah/app/AdhanService;->stopSelf()V

    .line 85
    return-void
.end method
