WebApplicationBuilder builder = WebApplication.CreateBuilder(args);

builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
        policy.AllowAnyOrigin()
              .AllowAnyMethod()
              .AllowAnyHeader());
});

List<Sneaker> sneakers = [
    new Sneaker { ID = 0, Name = "Nike Air Max 90", Price = 130, Image = "sneakers1.jpg" },
    new Sneaker { ID = 1, Name = "Adidas Ultraboost", Price = 150, Image = "sneakers2.jpg" },
    new Sneaker { ID = 2, Name = "Puma RS-X", Price = 90, Image = "sneakers3.jpg" },
    new Sneaker { ID = 3, Name = "New Balance 574", Price = 110, Image = "sneakers4.jpg" }, ];

int newItemID = sneakers.Count;  // Every time when you add new item you should increase this id by 1

WebApplication app = builder.Build();
app.UseCors();
app.MapGet("/items", GetAll);
app.MapGet("/items/{id}", GetByID);
app.MapPost("/items", Create);
app.MapPut("/items/{id}", Update);
app.MapDelete("/items/{id}", Delete);

app.Run();

IResult GetAll()
{
    return Results.Ok(sneakers);
}

IResult GetByID(int id)
{
    Sneaker? item = sneakers.FirstOrDefault(element => element.ID == id);
    if (item == null) return Results.NotFound();

    return Results.Ok(item);
}

IResult Create(Sneaker newItem)
{
    sneakers.Add(newItem);
    newItem.ID = newItemID++;

    return Results.Created($"/items/{newItem.ID}", newItem);
}

IResult Update(int id, Sneaker updatedItem)
{
    Sneaker? item = sneakers.FirstOrDefault(element => element.ID == id);
    if (item == null) return Results.NotFound();

    item.Name = updatedItem.Name;
    item.Price = updatedItem.Price;

    return Results.Ok(item);
}

IResult Delete(int id)
{
    Sneaker? item = sneakers.FirstOrDefault(element => element.ID == id);
    if (item == null) return Results.NotFound();

    sneakers.Remove(item);
    return Results.Ok();
}
