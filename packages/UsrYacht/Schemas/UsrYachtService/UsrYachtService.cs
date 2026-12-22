namespace Terrasoft.Configuration
{
   using System.ServiceModel;
   using System.ServiceModel.Web;
   using System.ServiceModel.Activation;
   using Terrasoft.Core.DB;
   using Terrasoft.Web.Common;
   using System;
   using System.Web.SessionState;
   [ServiceContract]
   [AspNetCompatibilityRequirements(RequirementsMode = AspNetCompatibilityRequirementsMode.Required)]
   public class YachtService : BaseService, IReadOnlySessionState
   {
       [OperationContract]
       [WebInvoke(Method = "POST", BodyStyle = WebMessageBodyStyle.Wrapped,
           RequestFormat = WebMessageFormat.Json, ResponseFormat = WebMessageFormat.Json)]

    public decimal GetMaxPriceByDriveTypeId(string driveTypeId)
       {
           if (string.IsNullOrEmpty(driveTypeId))
           {
               return -1;
           }
           Select select = new Select(UserConnection)
               .Column(Func.Max("UsrPrice"))
               .From("UsrYacht")
               .Where("UsrDriveTypeId").IsEqual(Column.Parameter(new Guid(driveTypeId)))
               .And("UsrStatusId").IsEqual(Column.Parameter(new Guid("2953e63b-77ed-4e37-96ba-a31ee7b990d3"))) // 1. Afloat
               as Select;
           decimal result = select.ExecuteScalar<decimal>();
           return result;
       }
       [OperationContract]
       [WebInvoke(Method = "GET", BodyStyle = WebMessageBodyStyle.Wrapped,
           RequestFormat = WebMessageFormat.Json, ResponseFormat = WebMessageFormat.Json)]
       public string GetExample()
       {
           return "OK!";
       }
	   [OperationContract]
          [WebInvoke(Method = "POST", BodyStyle = WebMessageBodyStyle.Wrapped,
              RequestFormat = WebMessageFormat.Json, ResponseFormat = WebMessageFormat.Json)]
          public decimal GetAvgPriceByDriveTypeId(string driveTypeId)
          {
              if (string.IsNullOrEmpty(driveTypeId))
              {
                  return -1;
              }
              Select select = new Select(UserConnection)
                  .Column(Func.Avg("UsrPrice"))
                  .From("UsrYacht")
                  .Where("UsrDriveTypeId").IsEqual(Column.Parameter(new Guid(driveTypeId)))
                  .And("UsrStatusId").IsEqual(Column.Parameter(new Guid("68d12ce6-414a-4250-b47b-8da9e8f20488"))) // Operational
                  as Select;
              object result = select.ExecuteScalar<object>();
              if (result == null || result is DBNull)
              {
                  return 0;
              }
              return Math.Round(Convert.ToDecimal(result), 2);
          }

   }
}