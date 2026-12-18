.class Lcom/waislamah/app/MainActivity$6;
.super Ljava/lang/Object;
.source "MainActivity.java"

# interfaces
.implements Landroid/webkit/ValueCallback;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/waislamah/app/MainActivity;->onBackPressed()V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x0
    name = null
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "Ljava/lang/Object;",
        "Landroid/webkit/ValueCallback<",
        "Ljava/lang/String;",
        ">;"
    }
.end annotation


# instance fields
.field final synthetic this$0:Lcom/waislamah/app/MainActivity;


# direct methods
.method constructor <init>(Lcom/waislamah/app/MainActivity;)V
    .locals 0

    .line 490
    iput-object p1, p0, Lcom/waislamah/app/MainActivity$6;->this$0:Lcom/waislamah/app/MainActivity;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method


# virtual methods
.method public bridge synthetic onReceiveValue(Ljava/lang/Object;)V
    .locals 0

    .line 490
    check-cast p1, Ljava/lang/String;

    invoke-virtual {p0, p1}, Lcom/waislamah/app/MainActivity$6;->onReceiveValue(Ljava/lang/String;)V

    return-void
.end method

.method public onReceiveValue(Ljava/lang/String;)V
    .locals 6

    .line 493
    if-eqz p1, :cond_1

    const-string v0, "root"

    invoke-virtual {p1, v0}, Ljava/lang/String;->contains(Ljava/lang/CharSequence;)Z

    move-result p1

    if-eqz p1, :cond_1

    .line 494
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    move-result-wide v0

    .line 495
    iget-object p1, p0, Lcom/waislamah/app/MainActivity$6;->this$0:Lcom/waislamah/app/MainActivity;

    invoke-static {p1}, Lcom/waislamah/app/MainActivity;->access$1000(Lcom/waislamah/app/MainActivity;)J

    move-result-wide v2

    sub-long v2, v0, v2

    const-wide/16 v4, 0x7d0

    cmp-long p1, v2, v4

    if-gez p1, :cond_0

    .line 496
    iget-object p1, p0, Lcom/waislamah/app/MainActivity$6;->this$0:Lcom/waislamah/app/MainActivity;

    invoke-virtual {p1}, Lcom/waislamah/app/MainActivity;->finish()V

    goto :goto_0

    .line 498
    :cond_0
    iget-object p1, p0, Lcom/waislamah/app/MainActivity$6;->this$0:Lcom/waislamah/app/MainActivity;

    invoke-static {p1, v0, v1}, Lcom/waislamah/app/MainActivity;->access$1002(Lcom/waislamah/app/MainActivity;J)J

    .line 499
    iget-object p1, p0, Lcom/waislamah/app/MainActivity$6;->this$0:Lcom/waislamah/app/MainActivity;

    const-string v0, "\u0627\u0636\u063a\u0637 \u0631\u062c\u0648\u0639 \u062a\u0627\u0646\u064a \u0644\u0644\u062e\u0631\u0648\u062c"

    const/4 v1, 0x0

    invoke-static {p1, v0, v1}, Landroid/widget/Toast;->makeText(Landroid/content/Context;Ljava/lang/CharSequence;I)Landroid/widget/Toast;

    move-result-object p1

    invoke-virtual {p1}, Landroid/widget/Toast;->show()V

    .line 502
    :cond_1
    :goto_0
    return-void
.end method
