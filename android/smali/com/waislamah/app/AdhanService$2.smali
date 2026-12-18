.class Lcom/waislamah/app/AdhanService$2;
.super Ljava/lang/Object;
.source "AdhanService.java"

# interfaces
.implements Landroid/media/MediaPlayer$OnErrorListener;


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

    .line 63
    iput-object p1, p0, Lcom/waislamah/app/AdhanService$2;->this$0:Lcom/waislamah/app/AdhanService;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method


# virtual methods
.method public onError(Landroid/media/MediaPlayer;II)Z
    .locals 1

    .line 66
    new-instance p1, Ljava/lang/StringBuilder;

    invoke-direct {p1}, Ljava/lang/StringBuilder;-><init>()V

    const-string v0, "player error "

    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object p1

    invoke-virtual {p1, p2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    move-result-object p1

    const-string p2, "/"

    invoke-virtual {p1, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object p1

    invoke-virtual {p1, p3}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    move-result-object p1

    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object p1

    const-string p2, "Waislamah"

    invoke-static {p2, p1}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 67
    iget-object p1, p0, Lcom/waislamah/app/AdhanService$2;->this$0:Lcom/waislamah/app/AdhanService;

    invoke-static {p1}, Lcom/waislamah/app/AdhanService;->-$$Nest$mclearPosition(Lcom/waislamah/app/AdhanService;)V

    .line 68
    iget-object p1, p0, Lcom/waislamah/app/AdhanService$2;->this$0:Lcom/waislamah/app/AdhanService;

    invoke-virtual {p1}, Lcom/waislamah/app/AdhanService;->stopSelf()V

    .line 69
    const/4 p1, 0x1

    return p1
.end method
