.class Lcom/waislamah/app/AdhanService$1;
.super Ljava/lang/Object;
.source "AdhanService.java"

# interfaces
.implements Landroid/media/MediaPlayer$OnCompletionListener;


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

    .line 56
    iput-object p1, p0, Lcom/waislamah/app/AdhanService$1;->this$0:Lcom/waislamah/app/AdhanService;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method


# virtual methods
.method public onCompletion(Landroid/media/MediaPlayer;)V
    .locals 0

    .line 59
    iget-object p1, p0, Lcom/waislamah/app/AdhanService$1;->this$0:Lcom/waislamah/app/AdhanService;

    invoke-static {p1}, Lcom/waislamah/app/AdhanService;->-$$Nest$mclearPosition(Lcom/waislamah/app/AdhanService;)V

    .line 60
    iget-object p1, p0, Lcom/waislamah/app/AdhanService$1;->this$0:Lcom/waislamah/app/AdhanService;

    invoke-virtual {p1}, Lcom/waislamah/app/AdhanService;->stopSelf()V

    .line 61
    return-void
.end method
