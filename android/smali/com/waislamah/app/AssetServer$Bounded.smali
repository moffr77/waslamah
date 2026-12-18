.class Lcom/waislamah/app/AssetServer$Bounded;
.super Ljava/io/InputStream;
.source "AssetServer.java"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/waislamah/app/AssetServer;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x8
    name = "Bounded"
.end annotation


# instance fields
.field private final in:Ljava/io/InputStream;

.field private remaining:J


# direct methods
.method constructor <init>(Ljava/io/InputStream;J)V
    .locals 0

    .line 217
    invoke-direct {p0}, Ljava/io/InputStream;-><init>()V

    .line 218
    iput-object p1, p0, Lcom/waislamah/app/AssetServer$Bounded;->in:Ljava/io/InputStream;

    .line 219
    iput-wide p2, p0, Lcom/waislamah/app/AssetServer$Bounded;->remaining:J

    .line 220
    return-void
.end method


# virtual methods
.method public close()V
    .locals 1
    .annotation system Ldalvik/annotation/Throws;
        value = {
            Ljava/io/IOException;
        }
    .end annotation

    .line 241
    iget-object v0, p0, Lcom/waislamah/app/AssetServer$Bounded;->in:Ljava/io/InputStream;

    invoke-virtual {v0}, Ljava/io/InputStream;->close()V

    .line 242
    return-void
.end method

.method public read()I
    .locals 5
    .annotation system Ldalvik/annotation/Throws;
        value = {
            Ljava/io/IOException;
        }
    .end annotation

    .line 224
    iget-wide v0, p0, Lcom/waislamah/app/AssetServer$Bounded;->remaining:J

    const-wide/16 v2, 0x0

    cmp-long v0, v0, v2

    if-gtz v0, :cond_0

    const/4 v0, -0x1

    return v0

    .line 225
    :cond_0
    iget-object v0, p0, Lcom/waislamah/app/AssetServer$Bounded;->in:Ljava/io/InputStream;

    invoke-virtual {v0}, Ljava/io/InputStream;->read()I

    move-result v0

    .line 226
    if-ltz v0, :cond_1

    iget-wide v1, p0, Lcom/waislamah/app/AssetServer$Bounded;->remaining:J

    const-wide/16 v3, 0x1

    sub-long/2addr v1, v3

    iput-wide v1, p0, Lcom/waislamah/app/AssetServer$Bounded;->remaining:J

    .line 227
    :cond_1
    return v0
.end method

.method public read([BII)I
    .locals 4
    .annotation system Ldalvik/annotation/Throws;
        value = {
            Ljava/io/IOException;
        }
    .end annotation

    .line 232
    iget-wide v0, p0, Lcom/waislamah/app/AssetServer$Bounded;->remaining:J

    const-wide/16 v2, 0x0

    cmp-long v2, v0, v2

    if-gtz v2, :cond_0

    const/4 p1, -0x1

    return p1

    .line 233
    :cond_0
    int-to-long v2, p3

    invoke-static {v2, v3, v0, v1}, Ljava/lang/Math;->min(JJ)J

    move-result-wide v0

    long-to-int p3, v0

    .line 234
    iget-object v0, p0, Lcom/waislamah/app/AssetServer$Bounded;->in:Ljava/io/InputStream;

    invoke-virtual {v0, p1, p2, p3}, Ljava/io/InputStream;->read([BII)I

    move-result p1

    .line 235
    if-lez p1, :cond_1

    iget-wide p2, p0, Lcom/waislamah/app/AssetServer$Bounded;->remaining:J

    int-to-long v0, p1

    sub-long/2addr p2, v0

    iput-wide p2, p0, Lcom/waislamah/app/AssetServer$Bounded;->remaining:J

    .line 236
    :cond_1
    return p1
.end method
